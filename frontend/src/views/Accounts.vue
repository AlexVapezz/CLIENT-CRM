<template>
  <div class="page_content">
    <div class="page_header">
      <h1 class="top_text">Bank Accounts</h1>

      <!-- Search -->
      <div class="filter_content">
        <select v-model="filterField" class="filter_select">
          <option value="customer">Customer</option>
          <option value="type">Type</option>
        </select>
        <input
          v-model="searchQuery"
          placeholder="Search..."
          class="filter_input search"
        />
      </div>
    </div>

    <!-- Add Account -->
    <div class="add_content">
      <p @click="showAddNew = !showAddNew" class="add_text">Add new account +</p>
      <div v-if="showAddNew" class="add_form">
        <select v-model="newAccount.customer_id" class="filter_select full_rounded">
          <option value="">Select Customer</option>
          <option v-for="c in customers" :value="c.id" :key="c.id">
            {{ c.name }}
          </option>
        </select>
        <input v-model="newAccount.type" placeholder="Type" class="filter_input add" />
        <input
          v-model="newAccount.balance"
          type="number"
          placeholder="Balance"
          class="filter_input add"
        />
        <button @click="addAccount" class="filter_button">
          + Add
        </button>
      </div>
    </div>

    <!-- Edit -->
    <div v-if="editing" class="add_content edit">
      <p class="add_text edit">Edit Account</p>
      <div class="add_form">
        <select v-model="editing.customer_id" class="filter_select full_rounded">
          <option v-for="c in customers" :value="c.id" :key="c.id">{{ c.name }}</option>
        </select>
        <input v-model="editing.type" placeholder="Type" class="filter_input add" />
        <input
          v-model="editing.balance"
          type="number"
          placeholder="Balance"
          class="filter_input add"
        />
        <button @click="updateAccount" class="filter_button green">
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
            <th>Type</th>
            <th>Balance</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="a in paginatedAccounts" :key="a.id">
            <td class="border p-2">{{ a.id }}</td>
            <td class="border p-2">{{ a.customer }}</td>
            <td class="border p-2">{{ a.type }}</td>
            <td class="border p-2 text-right">${{ a.balance }}</td>
            <td class="border p-2">
              <button @click="editing = { ...a }" class="table_edit">
                Edit
              </button>
              <button
                @click="deleteAccount(a.id)"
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

const accounts = ref([]);
const customers = ref([]);
const newAccount = ref({ customer_id: "", type: "", balance: 0 });
const editing = ref(null);

const searchQuery = ref("");
const filterField = ref("customer");

const currentPage = ref(1);
const rowsPerPage = ref(10);

const showAddNew = ref(false);

const API = "http://localhost:3000";

const loadData = async () => {
  accounts.value = (await axios.get(`${API}/accounts`)).data;
  customers.value = (await axios.get(`${API}/customers`)).data;
};

const addAccount = async () => {
  await axios.post(`${API}/accounts`, newAccount.value);
  newAccount.value = { customer_id: "", type: "", balance: 0 };
  loadData();
};

const updateAccount = async () => {
  if (editing.value.hasOwnProperty("customer")) {
    delete editing.value.customer;
  }
  await axios.put(`${API}/accounts/${editing.value.id}`, editing.value);
  editing.value = null;
  loadData();
};

const deleteAccount = async (id) => {
  if (confirm("Delete this account?")) {
    await axios.delete(`${API}/accounts/${id}`);
    loadData();
  }
};

// Filtered + Pagination
const filteredAccounts = computed(() => {
  const q = searchQuery.value.toLowerCase();
  return accounts.value.filter((a) =>
    a[filterField.value]?.toLowerCase().includes(q)
  );
});


// Pagination
const totalPages = computed(() =>
  Math.ceil(filteredAccounts.value.length / rowsPerPage.value)
);

const paginatedAccounts = computed(() => {
  const start = (currentPage.value - 1) * rowsPerPage.value;
  return filteredAccounts.value.slice(start, start + rowsPerPage.value);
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