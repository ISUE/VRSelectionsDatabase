<template>
  <div class="position-relative bg-grey-darken-4 rounded-lg pa-3 text-left">
    <v-btn
      size="small"
      variant="flat"
      color="grey-darken-3"
      class="position-absolute"
      style="top: 8px; right: 8px; z-index: 10;"
      @click="copyCitation"
    >
      <v-icon :color="copied ? 'success' : 'white'" size="small" class="mr-1">
        {{ copied ? 'mdi-check' : 'mdi-content-copy' }}
      </v-icon>
      <span :class="copied ? 'text-success' : 'text-white'" style="text-transform: none;">
        {{ copied ? 'Copied' : 'Copy' }}
      </span>
    </v-btn>
    <pre class="mb-0 overflow-x-auto"><code class="language-bibtex" ref="codeBlock">{{ text }}</code></pre>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useClipboard } from '@vueuse/core';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs-bibtex';

const props = defineProps<{
  text: string;
}>();

const codeBlock = ref<HTMLElement | null>(null);
const { copy, copied } = useClipboard({ source: props.text });

const copyCitation = () => {
  copy(props.text);
};

const highlight = () => {
  if (codeBlock.value) {
    Prism.highlightElement(codeBlock.value);
  }
};

onMounted(() => {
  highlight();
});

watch(() => props.text, () => {
  // If the text changes, re-highlight
  setTimeout(highlight, 0);
});
</script>

<style scoped>
pre {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-size: 0.875rem;
  line-height: 1.5;
  background-color: transparent !important;
  text-shadow: none !important;
}

code[class*="language-"],
pre[class*="language-"] {
  background: transparent !important;
  text-shadow: none !important;
  padding: 0 !important;
  margin: 0 !important;
}
</style>
