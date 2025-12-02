<template>
  <div class="outer">
    <div class="page">
      <HeaderSection />

      <div class="body-area">
        <BodySection>
          <router-view />
        </BodySection>
      </div>

      <FooterSection />
    </div>
  </div>
</template>

<script>
import HeaderSection from './components/HeaderSection.vue'
import BodySection from './components/BodySection.vue'
import FooterSection from './components/FooterSection.vue'

export default {
  components: { HeaderSection, BodySection, FooterSection },
}
</script>

<style>
/* outer page frame centered */
.outer {
  background: #ffffff;
  padding: 20px 0;
  display: flex;
  justify-content: center;
}

/* the bordered page to match your picture */
.page {
  width: 900px; /* adjust width to your taste */
  min-height: 700px;
  border: 2px solid #111;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  background: white;
}

/* ensure body area grows to fill space between header and footer */
.body-area {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
}
</style>
