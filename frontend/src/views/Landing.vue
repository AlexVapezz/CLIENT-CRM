<template>
  <div class="landing">

    <!-- Hero -->
    <section class="hero">
      <div class="hero-content">
        <h2>Modern Banking, Simplified</h2>
        <p>Manage your finances securely and efficiently with BankEase.</p>
        <button class="cta">Get Started</button>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <div class="feature">
        <h3>💳 Easy Payments</h3>
        <p>Instant transfers with zero hassle and transparent fees.</p>
      </div>
      <div class="feature">
        <h3>📈 Smart Insights</h3>
        <p>Track your spending and optimize your savings goals.</p>
      </div>
      <div class="feature">
        <h3>🔒 Security First</h3>
        <p>Advanced encryption to protect your data and money.</p>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <p>© 2025 BankEase. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: "LandingPage",
};
</script>

<style>
.landing {
  font-family: "Poppins", sans-serif;
  color: #333;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #fff;
  overflow-x: hidden;
  width: 100%;
}

.hero {
  background: #1749c662;
  color: white;
  text-align: center;
  padding: 120px 20px;
}

.hero-content h2 {
  font-size: 2.8rem;
  margin-bottom: 15px;
  color: #1749c6;
}

.hero-content p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  color: #1749c6;
}

.cta {
  background-color: white;
  color: #1749c6;
  border: none;
  padding: 12px 35px;
  font-size: 1rem;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cta:hover {
  background-color: #f0f0f0;
  transform: scale(1.05);
}

.features {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 60px 20px;
  background: #f9f9f9;
}

.feature {
  background: #1749c6;
  border: 1px solid #ddd;
  border-radius: 10px;
  margin: 15px;
  padding: 30px;
  max-width: 300px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: default;
}

.feature:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.feature h3 {
  margin-bottom: 10px;
  color: white;
}

.feature p {
  color: white;
  font-size: 0.95rem;
}

.footer {
  text-align: center;
  padding: 25px;
  background: #1749c6;
  color: white;
  font-size: 0.9rem;
  position: relative;
  margin-top: 1.35em;
}
</style>
