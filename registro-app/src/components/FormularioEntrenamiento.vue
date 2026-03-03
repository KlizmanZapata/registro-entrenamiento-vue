<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Entrenamiento } from '../interfaces/Entrenamiento'

const props = defineProps<{
  modelo: Entrenamiento
  editando: boolean
}>()

const emit = defineEmits(['guardar', 'cancelar'])

const localModel = ref({ ...props.modelo })

watch(
  () => props.modelo,
  (nuevo) => {
    localModel.value = { ...nuevo }
  }
)

const enviar = () => {
  emit('guardar', localModel.value)
}
</script>

<template>
  <form @submit.prevent="enviar">
    <div class="form-group">
      <label>Fecha:</label>
      <input type="date" v-model="localModel.fecha" required />
    </div>

    <div class="form-group">
      <label>Duración (min):</label>
      <input type="number" v-model.number="localModel.duracion" required />
    </div>

    <div class="form-group">
      <label>Distancia (km):</label>
      <input type="number" v-model.number="localModel.distancia" required />
    </div>

    <div class="form-buttons">
      <button type="submit" class="primary-btn">
        {{ editando ? 'Actualizar' : 'Guardar' }}
      </button>

      <button
        v-if="editando"
        type="button"
        class="cancel-btn"
        @click="emit('cancelar')"
      >
        Cancelar
      </button>
    </div>
  </form>
</template>