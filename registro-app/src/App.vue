<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { db } from './firebase'
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  query,
  orderBy,
  setDoc
} from 'firebase/firestore'

import FormularioEntrenamiento from './components/FormularioEntrenamiento.vue'
import EntrenamientoCard from './components/EntrenamientoCard.vue'
import type { Entrenamiento } from './interfaces/Entrenamiento'

const entrenamientos = ref<Entrenamiento[]>([])
const editando = ref(false)

const entrenamientoActual = ref<Entrenamiento>({
  fecha: '',
  duracion: 0,
  distancia: 0
})

const guardar = async (data: Entrenamiento) => {

  // ✅ Validación profesional
  if (!data.fecha || data.duracion <= 0 || data.distancia <= 0) {
    alert('Todos los campos deben ser válidos y mayores a 0')
    return
  }

  try {
    if (editando.value && data.id) {
      await setDoc(doc(db, 'entrenamientos', data.id), {
        fecha: data.fecha,
        duracion: data.duracion,
        distancia: data.distancia
      }, { merge: true })
    } else {
      await addDoc(collection(db, 'entrenamientos'), {
        fecha: data.fecha,
        duracion: data.duracion,
        distancia: data.distancia
      })
    }

    entrenamientoActual.value = { fecha: '', duracion: 0, distancia: 0 }
    editando.value = false

  } catch (error) {
    console.error('Error al guardar:', error)
  }
}

const editar = (e: Entrenamiento) => {
  entrenamientoActual.value = { ...e }
  editando.value = true
}

const eliminar = async (id: string) => {
  if (!confirm('¿Seguro que deseas eliminar este entrenamiento?')) return
  await deleteDoc(doc(db, 'entrenamientos', id))
}

onMounted(() => {
  const q = query(collection(db, 'entrenamientos'), orderBy('fecha', 'desc'))

  onSnapshot(q, (snapshot) => {
    entrenamientos.value = snapshot.docs.map(d => ({
      id: d.id,
      ...(d.data() as Omit<Entrenamiento, 'id'>)
    }))
  })
})
</script>

<template>
  <div class="container">
    <h1>Registro de Entrenamientos</h1>

    <FormularioEntrenamiento
      :modelo="entrenamientoActual"
      :editando="editando"
      @guardar="guardar"
      @cancelar="editando = false"
    />

    <EntrenamientoCard
      v-for="e in entrenamientos"
      :key="e.id"
      :entrenamiento="e"
      @editar="editar"
      @eliminar="eliminar"
    />
  </div>
</template>