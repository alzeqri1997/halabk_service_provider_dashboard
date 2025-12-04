<template>
  <ul v-if="getProfileInfo">
    <li class="nav-item d-flex align-items-center company-info">
      <b-img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" class="company-logo mr-4" />
      <div class="d-flex flex-column">
        <span :title="getProfileInfo.name" class="menu-title text-white text-reg-16">{{
          shortenText(getProfileInfo.name, 10)
        }}</span>
        <span class="menu-title text-truncate text-reg-12">{{
          getProfileInfo.user_type
        }}</span>
      </div>
    </li>
    <component
      :is="resolveNavItemComponent(item)"
      v-for="item in filteredItems(getProfileInfo)"
      :key="item.header || item.title"
      :item="item"
    />
  </ul>
</template>

<script>
import { resolveVerticalNavMenuItemComponent as resolveNavItemComponent } from '@core/layouts/utils';
import { provide, ref } from '@vue/composition-api';
import { mapGetters } from 'vuex';
import VerticalNavMenuHeader from '../vertical-nav-menu-header';
import VerticalNavMenuLink from '../vertical-nav-menu-link/VerticalNavMenuLink.vue';
import VerticalNavMenuGroup from '../vertical-nav-menu-group/VerticalNavMenuGroup.vue';

export default {
  components: {
    VerticalNavMenuHeader,
    VerticalNavMenuLink,
    VerticalNavMenuGroup,
  },
  props: {
    items: {
      type: Array,
      required: true,
    },
  },
  computed: {
    ...mapGetters({
      getProfileInfo: 'getProfileInfo',
    }),
  },
  methods: {
    shortenText(text, length) {
      return text.length > length ? text.split('').splice(0, length).join('').concat('', ' ...') : text;
    },
    filteredItems(val) {
          return this.items;
    },
  },
  watch: {
    getProfileInfo(val) {
      this.filteredItems(val);
    },
  },
  setup() {
    provide('openGroups', ref([]));

    return {
      resolveNavItemComponent,
    };
  },
};
</script>
