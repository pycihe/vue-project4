<script setup></script>

<template>
<h1>{{$t('title')}}</h1>
<h1>{{$t('intro')}}</h1>
  <p> 
     {{ $t('intro_text',{prog:'BATT'}) }} 
  </p>
  <p>
    {{ $t('promotion',{code:'BATT2025'}) }} 
  </p>
</template>

<style scoped></style>