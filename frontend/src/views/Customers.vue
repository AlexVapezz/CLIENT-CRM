<template>
  <div class="page_content">
    <div class="page_header">
      <h1 class="top_text">Customers</h1>

      <!-- Search + Filter -->
      <div class="filter_content">
        <select v-model="filterField" class="filter_select">
          <option value="name">Name</option>
          <option value="email">Email</option>
          <option value="phone">Phone</option>
        </select>
        <input
          v-model="searchQuery"
          placeholder="Search..."
          class="filter_input search"
        />
      </div>
    </div>

    <!-- Add Customer -->
    <div class="add_content">
      <p @click="showAddNew = !showAddNew" class="add_text">Add new customer +</p>
      <div v-if="showAddNew" class="add_form">
        <input v-model="newCustomer.name" placeholder="Name" class="filter_input add" />
        <input v-model="newCustomer.email" placeholder="Email" class="filter_input add" />
        <input v-model="newCustomer.phone" placeholder="Phone" class="filter_input add" />
        <button @click="addCustomer" class="filter_button">
          Add +
        </button>
      </div>
    </div>

    <!-- Edit -->
    <div v-if="editing" class="add_content edit">
      <p class="add_text edit">Edit Customer</p>
      <div class="add_form">
        <input v-model="editing.name" placeholder="Name" class="filter_input add" />
        <input v-model="editing.email" placeholder="Email" class="filter_input add" />
        <input v-model="editing.phone" placeholder="Phone" class="filter_input add" />
        <button @click="updateCustomer" class="filter_button green">
          Save
        </button>
        <button @click="editing = null" class="filter_button red">Cancel</button>
      </div>
    </div> 

    <!-- Table -->
    <div class="main_table">
      <table class="table_content">
        <thead class="table_header">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="result_row" v-for="c in paginatedCustomers" :key="c.id">
            <td class="border p-2">{{ c.id }}</td>
            <td class="border p-2">{{ c.name }}</td>
            <td class="border p-2">{{ c.email }}</td>
            <td class="border p-2">{{ c.phone }}</td>
            <td class="border p-2">
              <button @click="editing = { ...c }" class="table_edit">Edit</button>
              <button @click="deleteCustomer(c.id)" class="table_delete">Delete</button>
            </td>               
          </tr>              
        </tbody>
      </table>
    </div>

    <!-- Pagination Controls -->
    <div class="table_page">
      <button
        @click="prevPage"
        :disabled="currentPage === 1"
        class="button_table prev"
      >
        ⬅ Prev
      </button>

      <span class="page_text">Page {{ currentPage }} of {{ totalPages }}</span>

      <button
        @click="nextPage"
        :disabled="currentPage === totalPages"
        class="button_table next"
      >
        Next ➡
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "axios";

const customers = ref([]);
const newCustomer = ref({ name: "", email: "", phone: "" });
const editing = ref(null);
const searchQuery = ref("");
const filterField = ref("name");

const currentPage = ref(1);
const rowsPerPage = ref(10);

const showAddNew = ref(false);

const API = "http://localhost:3000/customers";

const loadCustomers = async () => {
  const res = await axios.get(API);
  customers.value = res.data;
};

const addCustomer = async () => {
  await axios.post(API, newCustomer.value);
  newCustomer.value = { name: "", email: "", phone: "" };
  loadCustomers();
};

const updateCustomer = async () => {
  await axios.put(`${API}/${editing.value.id}`, editing.value);
  editing.value = null;
  loadCustomers();
};

const deleteCustomer = async (id) => {
  if (confirm("Delete this customer?")) {
    await axios.delete(`${API}/${id}`);
    loadCustomers();
  }
};

// 🔍 Filtered data
const filteredCustomers = computed(() => {
  const q = searchQuery.value.toLowerCase();
  return customers.value.filter((c) =>
    c[filterField.value]?.toLowerCase().includes(q)
  );
});

// 📄 Pagination
const totalPages = computed(() =>
  Math.ceil(filteredCustomers.value.length / rowsPerPage.value)
);

const paginatedCustomers = computed(() => {
  const start = (currentPage.value - 1) * rowsPerPage.value;
  return filteredCustomers.value.slice(start, start + rowsPerPage.value);
});

const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++;
};
const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--;
};

onMounted(loadCustomers);
</script>

<style scoped src="../assets/styles/crm-styles.css"></style>