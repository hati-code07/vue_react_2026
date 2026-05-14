<!-- <script setup>
defineProps(['name', 'surn'])
</script>

<template>
  {{ name }}
  {{ surn }}
</template> -->

<!-- <template>
  <div>
    <ul>
      <li v-for="(user, index) in users" :key="index">
        {{ user }}
      </li>
    </ul>
  </div>
</template>

<script setup>
// Принимаем массив через пропсы
defineProps({
  users: {
    type: Array,
    required: true
  }
})
</script> -->


<!-- <template>
  <div class="employee-card">
    <h2>Данные сотрудника</h2>
    <p><strong>Имя:</strong> {{ name }}</p>
    <p><strong>Зарплата:</strong> {{ salary }} ₽</p>
    <p><strong>Возраст:</strong> {{ age }} лет</p>
  </div>
</template>

<script setup>
// Принимаем данные через пропсы
defineProps({
  name: {
    type: String,
    required: true
  },
  salary: {
    type: Number,
    required: true
  },
  age: {
    type: Number,
    required: true
  }
})
</script>

<style scoped>
.employee-card {
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;
  max-width: 300px;
}
</style> -->

<!-- <template>
  <div class="user-card">
    <h2>Данные пользователя</h2>
    <p><strong>Имя:</strong> {{ name }}</p>
    <p><strong>Зарплата:</strong> {{ salary }} ₽</p>
    <p><strong>Возраст:</strong> {{ age }} лет</p>
  </div>
</template>

<script setup>
// Указываем типы пропсов
defineProps({
  name: {
    type: String,    // тип String
    required: true,  // обязательный пропс
    default: 'Не указано' // значение по умолчанию
  },
  salary: {
    type: Number,    // тип Number
    required: true,
    validator: (value) => value >= 0 // проверка: зарплата не может быть отрицательной
  },
  age: {
    type: Number,    // тип Number
    required: true,
    validator: (value) => value >= 0 && value <= 120 // проверка возраста
  }
})
</script>

<style scoped>
.user-card {
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;
  max-width: 300px;
  margin: 20px auto;
}
</style> -->

<!-- <template>
  <div class="employee-card">
    <h3>Сотрудник #{{ id }}</h3>
    <p><strong>Имя:</strong> {{ name }}</p>
    <p><strong>Зарплата:</strong> {{ salary }} $</p>
    <p><strong>Возраст:</strong> {{ age }} лет</p>
  </div>
</template>

<script>
export default {
  name: 'User',
  props: {
    id: {
      type: Number,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    salary: {
      type: Number,
      required: true
    },
    age: {
      type: Number,
      required: true
    }
  }
}
</script> -->


<!-- <template>
  <div class="user-component">
    
    <div class="buttons">
      <button @click="increment" class="btn btn-primary">
        Увеличить счетчик
      </button> <br>
    
      <button @click="reset" class="btn btn-warning">
        Сбросить счетчик
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  increment: {
    type: Function,
    required: true
  },
  showMessage: {
    type: Function,
    required: true
  },
  reset: {
    type: Function,
    required: true
  }
})
</script> -->

<!-- <template>
  <div class="employee-card" :class="{ 'removing': isRemoving }">
    <div class="card-header">
      <h3>Сотрудник{{ user.id }}</h3>
      <span class="badge">{{ user.age }} лет</span>
    </div>
    
    <div class="card-body">
      <p><strong>Имя:</strong> {{ user.name }}</p>
      <p><strong>Зарплата:</strong> {{ user.salary }} $</p>
    </div>
    
    <div class="card-footer">
      <button @click="confirmRemove" class="btn btn-remove">
        <span class="icon"></span>
        Удалить сотрудника
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'User',
  props: {
    user: {
      type: Object,
      required: true
    },
    index: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      isRemoving: false
    }
  },
  methods: {
    confirmRemove() {
      if (confirm(`Удалить сотрудника ${this.user.name}?`)) {
        this.removeUser()
      }
    },
    removeUser() {
      this.isRemoving = true
      setTimeout(() => {
        this.$emit('remove-user', this.index)
      }, 300)
    }
  }
}
</script> -->

<template>
  <div class="user-card">
    <h3>{{ user.name }} </h3>
    <p>Зарплата: {{ user.salary }}</p>
    <p>Возраст: {{ user.age }} лет</p>
    <button @click="removeUser">Удалить</button>
  </div>
</template>

<script>
export default {
  name: 'User',
  props: {
    user: {
      type: Object,
      required: true
    },
    index: {
      type: Number,
      required: true
    }
  },
  methods: {
    removeUser() {
      this.$emit('remove-user', this.index)
    }
  }
}
</script>
