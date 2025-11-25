<script setup></script>

<template>
  <div>  
    <button v-on:click="$i18next.changeLanguage('en')">
      English</button>    
    <button v-on:click="$i18next.changeLanguage('zh')">
      繁體中文</button>  
    <button v-on:click="$i18next.changeLanguage('zh-CN')">
      简体中文</button>
  </div>  
  <nav>
    <router-link to="/">
      {{$t('home')}}
    </router-link> 
    <br>
    <router-link to="/about">
      {{$t('about')}}
    </router-link>
  </nav>
  <div>
    <router-view></router-view>
  </div>
</template>

<style scoped></style>