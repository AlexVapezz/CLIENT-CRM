import { createRouter, createWebHistory } from "vue-router";
import Landing from "../views/Landing.vue";
import Customers from "../views/Customers.vue";
import Accounts from "../views/Accounts.vue";
import Services from "../views/Services.vue";

const routes = [
  { path: "/", component: Landing },
  { path: "/customers", component: Customers },
  { path: "/accounts", component: Accounts },
  { path: "/services", component: Services },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});