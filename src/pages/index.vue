<template>
  <v-layout>
    <v-main>
      <v-row align="center" no-gutters class="pa-4 bg-white border-b mb-4">
        <v-col cols="auto" class="mr-6">
          <nuxt-link to="/" style="text-decoration: none; color: inherit;">
            <v-row align="center" no-gutters>
              <v-col cols="auto" class="mr-3">
                <v-img width="50px" :src="baseURL + 'vrfox.png'" eager @load="checkImagesLoaded" />
              </v-col>
              <v-col class="text-h5 font-weight-bold">
                Home
              </v-col>
            </v-row>
          </nuxt-link>
        </v-col>
        <v-col>
          <div class="text-h4 font-weight-bold">
            Interactive Database for Object Selection Techniques in Consumer VR Applications
          </div>
        </v-col>
      </v-row>

      <v-container fluid class="pt-2">

    <v-row>
      <v-col class="d-flex flex-column" cols="12" md="6">
        <v-card class="mt-2 flex-grow-1 bg-white" elevation="0" border rounded="lg">
          <v-card-title>What is this?</v-card-title>
          <v-card-text>
            <ul class="ml-12">
              <li>
                A database of VR scenarios where selections occur in consumer VR
                applications. Its intention is to connect the research
                literature on VR selection methodology with practical
                implementations.
              </li>
              <li>
                Context attributes (features) in VR selection scenarios were
                collected and organized into the 'Where' (Reference Frame and
                Target Type) and 'How' (Indication and Confirmation stages,
                Interactor, Outcome) taxonomies (image on the right).
              </li>
            </ul>
          </v-card-text>
          <div>
            <LinksSection />
          </div>
        </v-card>
        <v-card class="mt-2 flex-grow-1 bg-white" elevation="0" border rounded="lg">
          <v-card-title>Note</v-card-title>
          <v-card-text class="ml-4">
            Entries with * and ** indicate that the Interactor and Indication or
            Confirmation values have two variations. For Interactor and
            Indication, direct grab with virtual hand and pointing with a
            visible or an invisible ray are active depending on the distance
            from the target. For Confirmation, Analog - Continued Press is
            combined with Dwell. For these instances, we used the same video
            timestamp and differentiate between them with the * and **.
          </v-card-text>
        </v-card>
        <v-card class="mt-2 flex-grow-1 bg-white" elevation="0" border rounded="lg">
          <v-card-title>Contributing</v-card-title>
          <v-card-text>
            <v-row>
              <v-col
                cols="2"
                class="d-flex flex-column justify-center align-center"
              >
                <nuxt-link to="/contributions/">
                  <div class="text-center">
                    <v-icon size="50">mdi-arrow-right-circle</v-icon>
                  </div>
                </nuxt-link>
              </v-col>
              <v-col cols="10">
                This database is open-access,
                <nuxt-link to="/contributions/">open to contributions</nuxt-link
                >, and will be updated with new games and newly identified
                methods for selections in consumer VR applications. If you find
                it useful in your work, please consider
                <nuxt-link to="/contributions/">citing</nuxt-link> it.
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col class="d-flex flex-column" cols="12" md="6">
        <v-card class="mt-2 flex-grow-1 d-flex align-center justify-center bg-white" elevation="0" border rounded="lg">
          <template v-slot:default>
            <v-img :src="baseURL + 'webscreen.png'" eager @load="checkImagesLoaded" max-width="100%" contain />
          </template>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="3">
        <v-card elevation="0" border rounded="lg" class="bg-white">
          <v-card-title class="d-flex align-center">
            <v-icon icon="mdi-filter" class="mr-2" />
            Filters
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item>
                Selections within a filter use OR logic, selections across
                different filters uses AND logic.
              </v-list-item>
              <v-list-item>
                <v-list-item-title>Dimensions</v-list-item-title>
                <v-list-item-subtitle>
                  <v-select
                    chips
                    multiple
                    clearable
                    variant="outlined"
                    density="compact"
                    placeholder="Any"
                    hide-details
                    :items="dimensions"
                    v-model="selectedDimensions"
                  />
                </v-list-item-subtitle>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>Reference Frame</v-list-item-title>
                <v-list-item-subtitle>
                  <v-select
                    chips
                    multiple
                    clearable
                    variant="outlined"
                    density="compact"
                    placeholder="Any"
                    hide-details
                    :items="referenceFrames"
                    v-model="selectedReferenceFrames"
                  />
                </v-list-item-subtitle>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>Proximity</v-list-item-title>
                <v-list-item-subtitle>
                  <v-select
                    chips
                    multiple
                    clearable
                    variant="outlined"
                    density="compact"
                    placeholder="Any"
                    hide-details
                    :items="proximities"
                    v-model="selectedProximities"
                  />
                </v-list-item-subtitle>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>Target Type</v-list-item-title>
                <v-list-item-subtitle>
                  <v-select
                    chips
                    multiple
                    clearable
                    variant="outlined"
                    density="compact"
                    placeholder="Any"
                    hide-details
                    :items="targetTypes"
                    v-model="selectedTargetTypes"
                  />
                </v-list-item-subtitle>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>Interactor</v-list-item-title>
                <v-list-item-subtitle>
                  <v-select
                    chips
                    multiple
                    clearable
                    variant="outlined"
                    density="compact"
                    placeholder="Any"
                    hide-details
                    :items="interactors"
                    v-model="selectedInteractors"
                  />
                </v-list-item-subtitle>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>Indication</v-list-item-title>
                <v-list-item-subtitle>
                  <v-select
                    chips
                    multiple
                    clearable
                    variant="outlined"
                    density="compact"
                    placeholder="Any"
                    hide-details
                    :items="indications"
                    v-model="selectedIndications"
                  />
                </v-list-item-subtitle>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>Confirmation</v-list-item-title>
                <v-list-item-subtitle>
                  <v-select
                    chips
                    multiple
                    clearable
                    variant="outlined"
                    density="compact"
                    placeholder="Any"
                    hide-details
                    :items="confirmations"
                    v-model="selectedConfirmations"
                  />
                </v-list-item-subtitle>
              </v-list-item>
              <v-list-item>
                <v-list-item-title>Outcome</v-list-item-title>
                <v-list-item-subtitle>
                  <v-select
                    chips
                    multiple
                    clearable
                    variant="outlined"
                    density="compact"
                    placeholder="Any"
                    hide-details
                    :items="outcomes"
                    v-model="selectedOutcomes"
                  />
                </v-list-item-subtitle>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="9">
        <v-card elevation="0" border rounded="lg" class="bg-white">
          <v-card-title class="d-flex align-center flex-wrap">
            <v-icon icon="mdi-database" class="mr-2" />
            Database Entries
            <v-spacer class="d-none d-md-flex" />
            <v-text-field
              v-model="search"
              density="compact"
              label="Search"
              prepend-inner-icon="mdi-magnify"
              variant="solo-filled"
              flat
              hide-details
              single-line
              clearable
            />
          </v-card-title>
          <v-card-text>
            <v-progress-circular
              v-if="loading"
              indeterminate
              color="primary"
            ></v-progress-circular>
            <v-data-table
              v-if="imagesLoaded"
              :headers="headers"
              :items="filteredData"
              :items-per-page="25"
              :hover="true"
              v-model:search="debouncedSearch"
            >
              <template v-slot:item.action="{ item }">
                <v-btn
                  size="small"
                  variant="plain"
                  icon="mdi-information-outline"
                  @click="openEntryDetailCard(item)"
                />
              </template>
              <template v-slot:item.videoUrl="{ item }">
                <v-card :href="item.videoUrl" target="_blank">
                  <template #default>
                    <v-img :src="getThumbnailUrl(item.videoUrl)" />
                  </template>
                </v-card>
              </template>
            </v-data-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
  <CustomFooter />
  </v-main>

  <v-dialog v-model="showEntryDetailCard" width="auto">
    <EntryDetailCard :entry="selectedEntry" />
  </v-dialog>
  </v-layout>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { refDebounced } from "@vueuse/core";
import { useHead } from "#imports";
import type { Entry } from "~/types";

const { baseURL } = useRuntimeConfig().app;

useHead({
  link: [
    { rel: "canonical", href: new URL(baseURL, "https://cs.ucf.edu").href },
  ],
});

const loadCsv = useNuxtApp().$loadCsv;
const data = ref<Entry[]>([]);
const loading = ref(true);

onMounted(async () => {
  data.value = (await loadCsv()) as Entry[];
  dimensions.value = [...new Set(data.value.map((entry) => entry.dimensions))];
  referenceFrames.value = [
    ...new Set(data.value.map((entry) => entry.referenceFrame)),
  ];
  proximities.value = [...new Set(data.value.map((entry) => entry.proximity))];
  targetTypes.value = [...new Set(data.value.map((entry) => entry.targetType))];
  interactors.value = [...new Set(data.value.map((entry) => entry.interactor))];
  indications.value = [...new Set(data.value.map((entry) => entry.indication))];
  confirmations.value = [
    ...new Set(data.value.map((entry) => entry.confirmation)),
  ];
  outcomes.value = [...new Set(data.value.map((entry) => entry.outcome))];
  loading.value = false;
});

const search = ref("");
const debouncedSearch = refDebounced(search, 300);

const showEntryDetailCard = ref(false);
const selectedEntry = ref({} as Entry);

const openEntryDetailCard = (entry: Entry) => {
  selectedEntry.value = entry;
  showEntryDetailCard.value = true;
};

const headers = [
  {
    title: "",
    key: "action",
    sortable: false,
    filterable: false,
  },
  { title: "Video", key: "videoUrl", sortable: false, filterable: false },
  {
    title: "Application",
    key: "application",
    sortable: false,
    // width: "30%",
    filterable: false,
  },
  {
    title: "Description",
    key: "description",
    sortable: false,
    filterable: false,
    // width: "50%",
  },
  { title: "Dim.", key: "dimensions", sortable: false },
  { title: "Reference Frame", key: "referenceFrame", sortable: false },
  { title: "Proximity", key: "proximity", sortable: false },
  { title: "Target Type", key: "targetType", sortable: false },
  { title: "Interactor", key: "interactor", sortable: false },
  { title: "Indication", key: "indication", sortable: false },
  { title: "Confirmation", key: "confirmation", sortable: false },
  { title: "Outcome", key: "outcome", sortable: false },
];

// Filter States
const dimensions = ref<string[]>([]);
const selectedDimensions = ref<string[]>([]);
const referenceFrames = ref<string[]>([]);
const selectedReferenceFrames = ref<string[]>([]);
const proximities = ref<string[]>([]);
const selectedProximities = ref<string[]>([]);
const targetTypes = ref<string[]>([]);
const selectedTargetTypes = ref<string[]>([]);
const interactors = ref<string[]>([]);
const selectedInteractors = ref<string[]>([]);
const indications = ref<string[]>([]);
const selectedIndications = ref<string[]>([]);
const confirmations = ref<string[]>([]);
const selectedConfirmations = ref<string[]>([]);
const outcomes = ref<string[]>([]);
const selectedOutcomes = ref<string[]>([]);

const filteredData = computed(() => {
  return data.value.filter((entry) => {
    if (
      selectedDimensions.value.length > 0 &&
      !selectedDimensions.value.includes(entry.dimensions)
    ) {
      return false;
    }
    if (
      selectedReferenceFrames.value.length > 0 &&
      !selectedReferenceFrames.value.includes(entry.referenceFrame)
    ) {
      return false;
    }
    if (
      selectedProximities.value.length > 0 &&
      !selectedProximities.value.includes(entry.proximity)
    ) {
      return false;
    }
    if (
      selectedTargetTypes.value.length > 0 &&
      !selectedTargetTypes.value.includes(entry.targetType)
    ) {
      return false;
    }
    if (
      selectedInteractors.value.length > 0 &&
      !selectedInteractors.value.includes(entry.interactor)
    ) {
      return false;
    }
    if (
      selectedIndications.value.length > 0 &&
      !selectedIndications.value.includes(entry.indication)
    ) {
      return false;
    }
    if (
      selectedConfirmations.value.length > 0 &&
      !selectedConfirmations.value.includes(entry.confirmation)
    ) {
      return false;
    }
    if (
      selectedOutcomes.value.length > 0 &&
      !selectedOutcomes.value.includes(entry.outcome)
    ) {
      return false;
    }
    return true;
  });
});

const getThumbnailUrl = (url: string) => {
  try {
    const videoId = url
      .split(/(vi\/|v=|\/v\/|youtu\.be\/|\/embed\/|\/live\/)/)[2]
      .split(/[^0-9a-z_\-]/i)[0];
    return `https://img.youtube.com/vi/${videoId}/0.jpg`;
  } catch (error) {
    console.error(`Failed to generate a YouTube thumbnail for URL '${url}'`);
    return "open-in-new.svg";
  }
};

// New variables and methods for tracking image loading state
const imagesLoaded = ref(false);
const imageLoadCount = ref(0);

const checkImagesLoaded = () => {
  imageLoadCount.value++;
  if (imageLoadCount.value === 2) {
    // Update this count based on the total number of images
    imagesLoaded.value = true;
  }
};
</script>

<style scoped>
.large-text {
  font-size: 36px; /* Adjust the size as needed */
  letter-spacing: normal; /* Adjust the spacing as needed */
}

:deep(.v-data-table__td) {
  padding: 0px 11px !important;
}
</style>
