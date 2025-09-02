<template>
    <nav class="navbar navbar-expand-lg py-3 border-top border-1 sticky-top">
  <div class="container p-0">
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
      <li class="nav-item">
        <a href="#" aria-current="page"  class="nav-link active">Menu</a>
      </li>
        <li class="nav-item">
          <a class="nav-link" href="/feature">Featured</a>        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Previous</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Favorites</a>
        </li>
      </ul>
    </div>
  </div>
    </nav>
</template>

<script setup>

</script>

<style lang="scss" scoped>
    .nav-link:active{
      color: goldenrod;
      text-decoration: underline;
      text-decoration-thickness: 1px !important;
      text-underline-offset: 10px;
    }
    .nav-link.active{
      color: goldenrod;
      text-decoration: underline;
      text-decoration-thickness: 1px !important;
      text-underline-offset: 10px;
    }
    .nav-link:focus{
      color: goldenrod !important;
      text-decoration: underline;
      text-decoration-thickness: 1px !important;
      text-underline-offset: 10px;
    }
    .navbar-expand-lg{
      background: #F9F9F9 !important;
      box-shadow: rgba(9, 30, 66, 0.25) 0px 1px 1px, rgba(9, 30, 66, 0.13) 0px 0px 1px 1px;
    }
</style>