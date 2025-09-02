<template>
    <!-- Search Modal -->
<div class="modal fade" id="searchModal" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="searchModalLabel" aria-hidden="true">  <div class="modal-dialog modal-dialog">
    <div class="modal-content p-3">
      <div class="modal-header">
        <h5 class="modal-title" id="searchModalLabel">Search</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
      <div class="modal-body">
        <label for="searchInput" class="visually-hidden">Search</label>
        <input
          id="searchInput"
          ref="searchField"
          type="search"
          class="search-input"
          placeholder="Type to search..."
          aria-controls="searchResults"
        >
        <ul class="list-group search-result mt-3" id="searchResults">        </ul>
      </div>
    </div>
  </div>
</div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
    .modal.fade .modal-dialog {
      transform: translateY(-50px);
      transition: transform 0.4s ease-out;
    }
    .modal.show .modal-dialog {
      transform: translateY(0);
    }

    /* Modal design */
    .modal-content {
      border-radius: 15px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    }

    .modal-header {
      border-bottom: none;
      justify-content: center;
    }

    .modal-title {
      font-weight: bold;
      font-size: 1.5rem;
    }

    .modal-body {
      padding: 2rem;
    }

    /* Search input */
    .search-input {
      width: 100%;
      padding: 0.75rem 1rem;
      border-radius: 50px;
      border: 1px solid #ccc;
      font-size: 1rem;
      transition: all 0.3s;
    }

    .search-input:focus {
      outline: none;
      box-shadow: 0 0 10px rgba(37, 117, 252, 0.5);
      border-color: #2575fc;
    }

    /* Result list */
    .search-result {
      margin-top: 1rem;
      max-height: 200px;
      overflow-y: auto;
    }

    .search-result li {
      padding: 0.5rem 1rem;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.2s;
    }

    .search-result li:hover {
      background: rgba(37, 117, 252, 0.1);
    }
</style>