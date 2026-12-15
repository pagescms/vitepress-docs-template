# Field guide

Plan a weekend outdoors with a few short guides.

<script setup>
import { useData } from 'vitepress'
const { theme } = useData()
</script>

<ul>
  <li v-for="guide in theme.sidebar[0].items" :key="guide.link">
    <a :href="guide.link">{{ guide.text }}</a>
  </li>
</ul>
