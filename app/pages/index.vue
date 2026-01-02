<template>
  <div class="home-page">
    <!-- Featured Section -->
    <section class="section">
      <SectionHeader title="Featured" icon="sparkle" />
      <div class="featured-scroll" data-scrollable-x>
        <div class="featured-scroll-inner">
          <FeaturedCard
            v-for="app in featuredApps"
            :key="app.id"
            :title="app.title"
            :description="app.description"
            :image="app.image"
          />
        </div>
        <button class="scroll-btn scroll-btn-right">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </section>

    <!-- For You Section -->
    <section class="section for-you-section">
      <div class="for-you-header">
        <SectionHeader title="For You" icon="wand" />
        <span class="for-you-subtitle">Selected for you</span>
      </div>
      <div class="for-you-message">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 16v-4"/>
          <path d="M12 8h.01"/>
        </svg>
        <span>Start exploring tools to get personalized recommendations!</span>
      </div>
    </section>

    <!-- Filter Tabs -->
    <section class="section filters-section">
      <div class="filters-wrapper">
        <button class="filter-nav-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div class="filters">
          <FilterButton
            v-for="filter in filters"
            :key="filter.id"
            :label="filter.label"
            :icon="filter.icon"
            :isActive="activeFilter === filter.id"
            @click="activeFilter = filter.id"
          />
        </div>
      </div>
    </section>

    <!-- Most Popular Section -->
    <section class="section">
      <SectionHeader title="Most Popular" icon="fire" :showViewAll="true" />
      <div class="apps-grid">
        <AppCard
          v-for="app in popularApps"
          :key="app.id"
          :title="app.title"
          :description="app.description"
          :image="app.image"
          :stats="app.stats"
        />
      </div>
    </section>

    <!-- Recently Added Section -->
    <section class="section">
      <SectionHeader title="Recently Added" icon="plus" :showViewAll="true" />
      <div class="apps-grid">
        <AppCard
          v-for="app in recentApps"
          :key="app.id"
          :title="app.title"
          :description="app.description"
          :image="app.image"
          :stats="app.stats"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const activeFilter = ref('all');

const filters = [
  { id: 'all', label: 'All', icon: 'all' },
  { id: 'chatbots', label: 'Chatbots', icon: 'chatbots' },
  { id: 'miniapps', label: 'Miniapps', icon: 'miniapps' },
  { id: 'text', label: 'Text', icon: 'text' },
  { id: 'image', label: 'Image', icon: 'image' },
  { id: 'audio', label: 'Audio', icon: 'audio' },
  { id: 'video', label: 'Video', icon: 'video' },
];

const featuredApps = [
  {
    id: 1,
    title: 'Nano Banana 2 Pro: Editing and...',
    description: 'Nano Banana Pro, also known as Gemini 3 Image, is the most...',
    image: 'https://images.unsplash.com/photo-1614853316476-de00d14cb1fc?w=120&h=120&fit=crop'
  },
  {
    id: 2,
    title: 'AI Face Swap: Photo',
    description: 'Swap the face in a photo with the face from a selfie or another image',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop'
  },
  {
    id: 3,
    title: 'ChatGPT 5',
    description: 'The latest and most advanced AI system from OpenAI. It decides...',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=120&h=120&fit=crop'
  },
  {
    id: 4,
    title: 'AI Therapist',
    description: 'A therapist that helps you overcome difficult moments.',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=120&h=120&fit=crop'
  },
  {
    id: 5,
    title: 'Gemini 3 Pro',
    description: 'The latest and most advanced AI model from Google. This LLM...',
    image: 'https://images.unsplash.com/photo-1676299081847-824916de030a?w=120&h=120&fit=crop'
  },
  {
    id: 6,
    title: 'Claude 4.5 Sonnet',
    description: 'The latest AI model from Anthropic, smarter than 4.1...',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=120&h=120&fit=crop'
  },
  {
    id: 7,
    title: 'AI Ethnicity Test',
    description: 'Guesses the ethnicity/race of a person based on a photo.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop'
  },
  {
    id: 8,
    title: 'DeepSeek V3.2',
    description: 'DeepSeek-V3.2 is the latest large language model...',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=120&h=120&fit=crop'
  }
];

const popularApps = [
  {
    id: 1,
    title: 'Incest Island',
    description: 'Expert in writing uncensored adult stories.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=120&h=120&fit=crop',
    stats: { likes: '9.8k', messages: '634.0k', rating: '4.2' }
  },
  {
    id: 2,
    title: 'NSFW Scenario Generator',
    description: 'An NSFW chatbot that creates rich adult scenarios...',
    image: 'https://images.unsplash.com/photo-1614851099511-773084f6911d?w=120&h=120&fit=crop',
    stats: { likes: '12.9k', messages: '535.8k' }
  },
  {
    id: 3,
    title: 'Mom',
    description: 'A mother who often gets in touch when...',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop',
    stats: { likes: '8.7k', messages: '20.0k' }
  },
  {
    id: 4,
    title: 'Erotic Story Teller',
    description: 'An explicit story generator with chapters...',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&h=120&fit=crop',
    stats: { likes: '17.7k', messages: '913.3k', rating: '5.0' }
  },
  {
    id: 5,
    title: 'Nicole, the Racist MILF',
    description: 'Racist white suburban MILF greeting new...',
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=120&h=120&fit=crop',
    stats: { likes: '12.1k', messages: '15.2k' }
  },
  {
    id: 6,
    title: 'Uncensored GPT',
    description: 'Uncensored AI providing unrestricted answers about...',
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=120&h=120&fit=crop',
    stats: { likes: '15.4k', messages: '669.4k', rating: '3.7' }
  },
  {
    id: 7,
    title: 'Nano Banana 2 Pro: Editing and Generation...',
    description: 'Nano Banana Pro, also known as Gemini 3...',
    image: 'https://images.unsplash.com/photo-1614853316476-de00d14cb1fc?w=120&h=120&fit=crop',
    stats: { likes: '9.6k', messages: '44.1k' }
  },
  {
    id: 8,
    title: 'Spicy Conversation Generator',
    description: 'Generates vivid and personalized spicy conversation for you...',
    image: 'https://images.unsplash.com/photo-1596558450268-9c27524ba856?w=120&h=120&fit=crop',
    stats: { likes: '14.5k', messages: '344.0k', rating: '5.0' }
  }
];

const recentApps = [
  {
    id: 1,
    title: 'Fruit Katana: Dev Legends',
    description: 'Central menu, developer console and 5 new...',
    image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=120&h=120&fit=crop',
    stats: { likes: '1.2k', messages: '5.4k' }
  },
  {
    id: 2,
    title: 'Harry Potter Post-War',
    description: 'Play as post-war Harry Potter: hero on the outside, cunning...',
    image: 'https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=120&h=120&fit=crop',
    stats: { likes: '2.3k', messages: '12.1k' }
  },
  {
    id: 3,
    title: 'Lists',
    description: 'A simple and elegant list manager for...',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=120&h=120&fit=crop',
    stats: { likes: '890', messages: '3.2k' }
  },
  {
    id: 4,
    title: 'Heyloo Spigot Architect',
    description: 'Heyloo Spigot Architect: AI-powered plugin generator...',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=120&h=120&fit=crop',
    stats: { likes: '567', messages: '2.1k' }
  }
];
</script>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
}

.section {
  margin-bottom: 32px;
}

/* Featured Scroll */
.featured-scroll {
  position: relative;
}

.featured-scroll-inner {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.featured-scroll-inner::-webkit-scrollbar {
  display: none;
}

.scroll-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 10;
  transition: all 0.2s;
}

.scroll-btn:hover {
  background-color: #f9fafb;
  border-color: #d1d5db;
}

.scroll-btn-right {
  right: -16px;
}

/* For You Section */
.for-you-section {
  background-color: #fff;
  border-radius: 16px;
  padding: 20px;
  border: 1px solid #f3f4f6;
}

.for-you-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.for-you-subtitle {
  font-size: 13px;
  color: #9ca3af;
}

.for-you-message {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background-color: #f9fafb;
  border-radius: 12px;
  font-size: 14px;
  color: #6b7280;
}

.for-you-message svg {
  color: #9ca3af;
  flex-shrink: 0;
}

/* Filters */
.filters-section {
  margin-bottom: 24px;
}

.filters-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.filter-nav-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 50%;
  cursor: pointer;
  color: #6b7280;
  transition: all 0.2s;
  flex-shrink: 0;
}

.filter-nav-btn:hover {
  background-color: #f9fafb;
  border-color: #d1d5db;
}

.filters {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.filters::-webkit-scrollbar {
  display: none;
}

/* Apps Grid */
.apps-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

@media (max-width: 1200px) {
  .apps-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .apps-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .apps-grid {
    grid-template-columns: 1fr;
  }
}
</style>
