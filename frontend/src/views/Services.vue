<template>
  <div class="page_content">
    <div class="page_header">
      <h1 class="top_text">Services</h1>

      <!-- Search -->
      <div class="filter_content">
        <select v-model="filterField" class="filter_select">
          <option value="customer">Customer</option>
          <option value="name">Service</option>
        </select>
        <input
          v-model="searchQuery"
          placeholder="Search..."
          class="filter_input search"
        />
      </div>
    </div>

    <!-- Add Service -->
    <div class="add_content">
      <p @click="showAddNew = !showAddNew" class="add_text">Add new service +</p>
      <div v-if="showAddNew" class="add_form">
        <select v-model="newService.customer_id" class="filter_select full_rounded">
          <option value="">Select Customer</option>
          <option v-for="c in customers" :value="c.id" :key="c.id">
            {{ c.name }}
          </option>
        </select>
        <input v-model="newService.name" placeholder="Service Name" class="filter_input add" />
        <input
          v-model="newService.monthly_cost"
          type="number"
          placeholder="Monthly Cost"
          class="filter_input add"
        />
        <button @click="addService" class="filter_button">
          + Add
        </button>
      </div>
    </div>

    <!-- Edit -->
    <div v-if="editing" class="add_content edit">
      <h2 class="add_text edit">Edit Service</h2>
      <div class="add_form">
        <select v-model="editing.customer_id" class="filter_select full_rounded">
          <option v-for="c in customers" :value="c.id" :key="c.id">{{ c.name }}</option>
        </select>
        <input v-model="editing.name" placeholder="Service Name" class="filter_input add" />
        <input
          v-model="editing.monthly_cost"
          type="number"
          placeholder="Monthly Cost"
          class="filter_input add"
        />
        <button @click="updateService" class="filter_button green">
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
            <th>Customer</th>
            <th>Service</th>
            <th>Monthly Cost</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in paginatedServices" :key="s.id">
            <td class="border p-2">{{ s.id }}</td>
            <td class="border p-2">{{ s.customer }}</td>
            <td class="border p-2">{{ s.name }}</td>
            <td class="border p-2 text-right">${{ s.monthly_cost }}</td>
            <td class="border p-2">
              <button @click="editing = { ...s }" class="table_edit">
                Edit
              </button>
              <button
                @click="deleteService(s.id)"
                class="table_delete"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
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

const services = ref([]);
const customers = ref([]);
const newService = ref({ customer_id: "", name: "", monthly_cost: 0 });
const editing = ref(null);

const searchQuery = ref("");
const filterField = ref("customer");

const currentPage = ref(1);
const rowsPerPage = ref(10);

const showAddNew = ref(false);

const API = "http://localhost:3000";

const loadData = async () => {
  services.value = (await axios.get(`${API}/services`)).data;
  customers.value = (await axios.get(`${API}/customers`)).data;
};

const addService = async () => {
  await axios.post(`${API}/services`, newService.value);
  newService.value = { customer_id: "", name: "", monthly_cost: 0 };
  loadData();
};

const updateService = async () => {
  if (editing.value.hasOwnProperty("customer")) {
    delete editing.value.customer;
  }
  await axios.put(`${API}/services/${editing.value.id}`, editing.value);
  editing.value = null;
  loadData();
};

const deleteService = async (id) => {
  if (confirm("Delete this service?")) {
    await axios.delete(`${API}/services/${id}`);
    loadData();
  }
};

// Filtered + Pagination
const filteredServices = computed(() => {
  const q = searchQuery.value.toLowerCase();
  return services.value.filter((s) =>
    s[filterField.value]?.toLowerCase().includes(q)
  );
});


// Pagination
const totalPages = computed(() =>
  Math.ceil(filteredServices.value.length / rowsPerPage.value)
);

const paginatedServices = computed(() => {
  const start = (currentPage.value - 1) * rowsPerPage.value;
  return filteredServices.value.slice(start, start + rowsPerPage.value);
});

const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++;
};
const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--;
};

onMounted(loadData);
</script>

<style scoped src="../assets/styles/crm-styles.css"></style>