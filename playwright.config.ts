import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',fullyParallel:true,workers:3,timeout:30000,use:{baseURL:'http://127.0.0.1:4173',reducedMotion:'reduce'},projects:[{name:'chromium',use:{browserName:'chromium'}},{name:'firefox',use:{browserName:'firefox'}},{name:'webkit',use:{browserName:'webkit'}}],reporter:[['list'],['html',{open:'never'}]]});
