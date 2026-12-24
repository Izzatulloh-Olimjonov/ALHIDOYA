
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import QuranView from '../views/QuranView.vue'
import DhikrView from '../views/DhikrView.vue'
import KnowledgeView from '../views/KnowledgeView.vue'
import QiblaView from '../views/QiblaView.vue'
import QorilarView from '../views/QorilarView.vue'
import CalendarView from '../views/CalendarView.vue'
import AqidaView from '../views/AqidaView.vue'
import FiqhView from '../views/FiqhView.vue'
import HadisView from '../views/HadisView.vue'
import TafsirView from '../views/TafsirView.vue'
import AccountView from '../views/AccountView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/quran',
    name: 'quran',
    component: QuranView
  },
    {
    path: '/dhikr',
    name: 'dhikr',
    component: DhikrView
  },
  {
  path: '/knowledge',
  name: 'knowledge',
  component: KnowledgeView
},
{
  path: '/qibla',
  name: 'qibla',
  component: QiblaView
},
{ path: '/qorilar',
  name: 'qorilar',
  component: QorilarView 
},
{
  path: '/calendar',
  name: 'calendar',
  component: CalendarView
},
{
  path: '/aqida',
  name: 'aqida',
  component: AqidaView
},
{
  path: '/fiqh',
  name: 'fiqh',
  component: FiqhView
},
{
  path: '/hadis',
  name: 'hadis',
  component: HadisView
},
{
  path: '/tafsir',
  name: 'tafsir',
  component: TafsirView
},
{
  path: '/account',
  name: 'account',
  component: AccountView
},
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
