<script setup lang="ts">
import type { Entrenamiento } from '../interfaces/Entrenamiento'

defineProps<{
  entrenamiento: Entrenamiento
}>()

const emit = defineEmits(['editar', 'eliminar'])
</script>

<template>
  <div class="card">
    <div class="card-info">
      <span><strong>Fecha:</strong> {{ entrenamiento.fecha }}</span>
      <span><strong>Duración:</strong> {{ entrenamiento.duracion }} min</span>
      <span><strong>Distancia:</strong> {{ entrenamiento.distancia }} km</span>
    </div>

    <div class="card-actions">
      <button class="edit-btn" @click="emit('editar', entrenamiento)">
        Editar
      </button>
      <button class="delete-btn" @click="emit('eliminar', entrenamiento.id)">
        Eliminar
      </button>
    </div>
  </div>
</template>