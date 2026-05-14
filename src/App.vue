<!-- ВВЕДЕНИЕ -->

<!-- <script setup>
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
    </div>
  </header>

  <main>
    <TheWelcome />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style> -->


<!-- <script>
	export default {
		name: 'App',
	}
  
</script>

<template>
	<div>
		<h1>Это заголовок первого уровня</h1>
		<h2>Это заголовок второго уровня</h2>
	</div>
</template> -->


<!-- <template>
	<p>{{ name }}</p>
	<p>{{ surn }}</p>
</template>

<script>
export default {
	data() {
		return {
			name: 'john',
			surn: 'smit',
		}
	}
}
</script> -->


<!-- <template>
	<div>
		<a :href="href">{{ text }}</a>
	</div>
</template>

<script>
export default {
	data() {
		return {
			text: 'page',
			href: 'page.html',
		}
	}
}
</script> -->

<!-- <script>
export default {
	data() {
		return {
      num: 5,
		}
	}
}
</script> 

<template>
  {{ num ** 2 }}
</template> -->

<!-- <script>
export default {
	data() {
		return {
      num1: 1,
      num2: 2,
      num3: 3,
		}
	}
}
</script> 

<template>
  {{ num1 + num2 + num3 }}
</template> -->

<!-- <script>
export default {
	data() {
		return {
			arr: ['x', 'y', 'z'],
		}
	}
}
</script>

<template>
	<p>{{ arr[0] }}</p>
	<p>{{ arr[1] }}</p>
	<p>{{ arr[2] }}</p>
</template> -->

<!-- <script>
export default {
	data() {
		return {
			arr: [1, 2, 3],
		}
	}
}
</script>
<template>
  <div>
    <p> {{ arr[0] + arr[1] + arr[2]}}</p>
  </div>
</template> -->

<!-- <script>
export default {
data() {
	return {
		obj: {x: 1, y: 2, z: 3},
	}
}
}
</script>
<template>
  <div>
    {{ obj['x'] + obj['y'] + obj['z'] }}
  </div>
</template> -->

<!-- <script>
export default {
  data() {
    return {
    }
  },
  methods: {
    showDate() {
      const currentDate = new Date();
      alert(currentDate);
    }
  }
}
</script>
<template>
  <div>
    {{ showDate() }}
  </div>
</template> -->

<!-- <script>
export default {
  data() {
    return {
    }
  },
  methods: {
    showDate() {
      const currentDate = new Date();
      alert(currentDate);
    }
  }
}
</script>
<template>
  <div>
     <button @click="showDate">Показать дату</button> 
  </div>
</template> -->

<!-- <script>
export default{
  data (){
    return{
      num1: 1,
      num2: 2,
    }
  },
methods: {
    showSum() {
      alert(this.num1 + this.num2);
    }
  }
}
</script>
<template>
  <div>
    {{ showSum() }}
  </div>
</template> -->

<!-- <script>
export default {
  methods: {
    showSquare() {
      const userInput = prompt('Введите число:');
      if (userInput !== null && userInput !== '') {
        const number = Number(userInput);
        if (!isNaN(number)) {
          alert(number * number);
        } else {
          alert('Пожалуйста, введите корректное число');
        }
      }
    }
  }
}
</script>

<template>
  <div>
    <button @click="showSquare(7)">Квадрат числа</button>
  </div>
</template> -->

<!-- <script>
export default {
  methods: {
    showSquare(number) {
      alert(number * number);
    }
  }
}
</script>
<template>
  <div>
    <button @click="showSquare(2)">Показать квадрат числа 2</button> <br>
    <button @click="showSquare(3)">Показать квадрат числа 3</button>
  </div>
</template> -->

<!-- <script>
export default {
  data() {
    return {
      text: 'Hi!' 
    }
  }
}
</script>

<template>
  <div>
    <p>{{ text }}</p>
  </div>
</template> -->

<!-- <script>
export default {
  data() {
    return {
      text: 'Hi!'
    }
  },
  methods: {
    changeText() {
      this.text = '!!!!!';
    }
  }
}
</script>

<template>
  <div>
    <p>{{ text }}</p>
    <button @click="changeText">Изменить текст</button>
  </div>
</template> -->

<!-- <script>
export default {
  data() {
    return {
      text: 'Начальный текст'
    }
  },
  methods: {
    setTextFirst() {
      this.text = 'Первый текст';
    },
    setTextSecond() {
      this.text = 'Второй текст';
    }
  }
}
</script>
<template>
  <div>
    <p>{{ text }}</p>
    <button @click="setTextFirst">Установить первый текст</button>
    <button @click="setTextSecond">Установить второй текст</button>
  </div>
</template> -->

<!-- <script>
export default {
  data() {
    return {
      cost: 100,    
      amount: 5    
    }
  },
  computed: {
    price() {
      return this.cost * this.amount;
    }
  }
}
</script>
<template>
  <div>
    <p>Цена одного продукта: {{ cost }} руб.</p>
    <p>Количество: {{ amount }} шт.</p>
    <p>Полная стоимость: {{ price }} руб.</p>
  </div>
</template> -->

<!-- УСЛОВИЯ -->
 
<!-- <template>
  <div>
    <p v-if="visible">Первый абзац</p>
    <p v-else>Второй абзац</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      visible: true 
    }
  }
}
</script> -->

<!-- <template>
	<p v-if="!hidden">text</p>
</template>
<script>
export default {
  data() {
    return {
      hidden: false
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <p v-if="isVisible">Буууууу</p>
    <button @click="showParagraph">Показать абзац</button>
  </div>
</template>
<script>
export default {
  data() {
    return {
      isVisible: false
    }
  },
  methods: {
    showParagraph() {
      this.isVisible = true; 
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <p v-if="isVisible">!!!!!!!!!!</p>
    <button @click="showParagraph">Показать</button> <br>
    <button @click="hideParagraph">Скрыть</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isVisible: false
    }
  },
  methods: {
    showParagraph() {
      this.isVisible = true;
    },
    hideParagraph() {
      this.isVisible = false;
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <p v-if="isVisible">!!!!</p>
    <p v-else style="color: gray">????</p>
    <button v-if="isVisible" @click="isVisible = false">Скрыть</button>
    <button v-else @click="isVisible = true">Показать</button>
  </div>
</template>
<script>
export default {
  data() {
    return {
      isVisible: false
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <button @click="toggle1">toggle 1</button> <br>
    <p v-if="visible1">Первый абзац</p>
    <button @click="toggle2">toggle 2</button> <br>
    <p v-if="visible2">Второй абзац</p>
    <button @click="toggle3">toggle 3</button> <br>
    <p v-if="visible3">Третий абзац</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      visible1: false,
      visible2: false,
      visible3: false
    }
  },
  methods: {
    toggle1() {
      this.visible1 = !this.visible1;
    },
    toggle2() {
      this.visible2 = !this.visible2;
    },
    toggle3() {
      this.visible3 = !this.visible3;
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <button @click="toggle1">
      {{ visible1 ? 'Скрыть первый' : 'Показать первый' }}
    </button>
    <p v-if="visible1">Первый абзац текста</p>
    <button @click="toggle2">
      {{ visible2 ? 'Скрыть второй' : 'Показать второй' }}
    </button>
    <p v-if="visible2">Второй абзац текста</p>
    <button @click="toggle3">
      {{ visible3 ? 'Скрыть третий' : 'Показать третий' }}
    </button>
    <p v-if="visible3">Третий абзац текста</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      visible1: false,
      visible2: false,
      visible3: false
    }
  },
  methods: {
    toggle1() {
      this.visible1 = !this.visible1;
    },
    toggle2() {
      this.visible2 = !this.visible2;
    },
    toggle3() {
      this.visible3 = !this.visible3;
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <p v-if="isAdmin">!!!!!!!</p>
    <p v-else>???????</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isAdmin: false
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <p v-if="age < 18">подросток</p>
    <p v-else-if="age >= 19 && age <= 25">молодой человек</p>
    <p v-else-if="age > 26">мужчина</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      age: 25 
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <button @click="hideAll">Скрыть все абзацы</button>
    
    <p v-if="visible1">Первый абзац текста</p>
    <p v-if="visible2">Второй абзац текста</p>
    <p v-if="visible3">Третий абзац текста</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      visible1: true,
      visible2: true,
      visible3: true
    }
  },
  methods: {
    hideAll() {
      this.visible1 = false;
      this.visible2 = false;
      this.visible3 = false;
    }
  }
}
</script> -->

<!-- ЦИКЛЫ -->

<!-- <template>
  <div>
    <div v-for="(item, index) in items" :key="index">
     {{ item }}
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: [1, 2, 3, 4, 5]
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <div v-for="(item, index) in items" :key="index">
     {{ item ** 2 }}
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: [1, 2, 3, 4, 5]
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <ul>
      <li v-for="(item, index) in items" :key="index">
        {{ item }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: [1, 2, 3, 4, 5]
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <ul>
      <li v-for="(item, index) in arr" :key="index">
       {{ index }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      arr: ['x', 'y', 'z']
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <ul>
      <li v-for="(value, key) in users" :key="key">
        {{ value }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      users: {
        user1: '100$',
        user2: '200$',
        user3: '300$'
      }
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <div v-for="item in items" :key="item">
      <p>{{ item }}</p>
      <p class="divider"></p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: [1, 2, 3]
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <ul>
      <template v-for="(item, index) in items" :key="index">
        <li>{{ item }}</li>
        <li class="divider"></li>
      </template>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: [1, 2, 3]
    }
  }
}
</script> -->


<!-- <template>
  <div>
    <ul>
      <li v-for="(item, index) in hrefs" :key="index">
        <a :href="item.href">{{ item.text }}</a>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      hrefs: [
        { href: '1.html', text: 'text1' },
        { href: '2.html', text: 'text2' },
        { href: '3.html', text: 'text3' }
      ]
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <p v-for="num in 30" :key="num">
      {{ num }}
    </p>
  </div>
</template>

<script>
export default {
}
</script> -->

<!-- <template>
  <div>
    <p v-for="item in positiveItems" :key="item">
      {{ item }}
    </p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: [1, -2, 3, -4, 5]
    }
  },
  computed: {
    positiveItems() {
      return this.items.filter(item => item > 0);
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <ul>
      <li v-for="product in products" :key="product.id">
        {{ product.name }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      products: [
        { id: 1, name: 'product1' },
        { id: 2, name: 'product2' },
        { id: 3, name: 'product3' }
      ]
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <button @click="addItem">Добавить пункт</button>
    
    <ul>
      <li v-for="(item, index) in items" :key="index">
        {{ item }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: ['пункт 1', 'пункт 2', 'пункт 3']
    }
  },
  methods: {
    addItem() {
      const newItem = `пункт ${this.items.length + 1}`;
      this.items.push(newItem);
    }
  }
}
</script> -->

<!-- СТИЛИ -->

<!-- <template>
  <div class="container">
    <p>Первый абзац</p>
  </div>
</template>
<script>
export default {
  name: 'MyComponent'
}
</script>
<style>
p {
  color: palegreen;
  font-size: 18px;
  font-family: Arial, sans-serif;
  margin-bottom: 10px;
}
</style> -->

<!-- <template>
  <div>
    <p :class="cssClasses">
      !!!!!!!!!
    </p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      cssClasses: 'active valid'
    }
  }
}
</script>
<style>
.active {
  color: green;
  font-weight: bold;
}
.valid {
  border: 2px solid green;
  padding: 10px;
  border-radius: 5px;
}
</style> -->

<!-- <template>
  <div>
    <p :class="{ hidden }">
      !!!!!!!!
    </p>
    
    <button @click="hidden = !hidden">
      {{ hidden ? 'Показать' : 'Скрыть' }}
    </button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      hidden: true
    }
  }
}
</script>

<style>
.hidden {
  display: none;
}
</style> -->

<!-- <template>
  <div>
    <p :class="classes">Текст</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      classes: {
        active: true,
        valid: false
      }
    }
  }
}
</script>
<style>
.active {
  color: #2196F3;
  text-decoration: underline;
}
.valid {
  background-color: #4CAF50;
  color: white;
  padding: 5px;
}
</style> -->

<!-- <template>
  <div>
    <p class="colored-paragraph">
      Погода ужас!
    </p>
  </div>
</template>

<script>
export default {
}
</script>

<style>
.colored-paragraph {
  color: green;
  background-color: yellow;
  padding: 10px;
  border-radius: 5px;
  font-size: 18px;
  font-weight: bold;
}
</style> -->

<!-- <template>
  <div>
    <p class="bold-italic">
     !!!!!
    </p>
  </div>
</template>

<script>
export default {
}
</script>

<style>
.bold-italic {
  font-weight: bold;
  font-style: italic;
  font-size: 18px;
}
</style> -->

<!-- ФОРМЫ -->

<!-- <template>
  <div>
    <input 
      type="text" 
      v-model="inputText" 
      placeholder="Введите текст"
    >
    <p>{{ inputText }}</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      inputText: ''
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <input 
      type="text" 
      v-model="inputText" 
      placeholder="Введите текст..."
    >
    <p>{{ inputText.toUpperCase() }}</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      inputText: ''
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <input 
      type="number" 
      v-model="number" 
      placeholder="Введите число"
    >
    <p>Квадрат: {{ number * number }}</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      number: 0
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <p>Результат: {{ res }}</p>
    <input v-model="num" type="number" placeholder="Введите число">
    <button @click="calc">work</button>
  </div>
</template>
<script>
export default {
  data() {
    return {
      num: 0,
      res: 0
    }
  },
  methods: {
    calc: function() {
      this.res = Math.sqrt(this.num);
    }
  }
}
</script> -->


<!-- <template>
  <div>
    <textarea 
      v-model="text" 
      placeholder="Введите текст"
    ></textarea>
    <p>{{ text }}</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      text: ''
    }
  }
}
</script> -->


<!-- <template>
  <div>
    <textarea v-model="text"></textarea>
    <button @click="splitWords">Получить слова</button>
    <ul>
      <li v-for="word in words" :key="word">{{ word }}</li>
    </ul>
  </div>
</template>
<script>
export default {
  data() {
    return {
      text: '',
      words: []
    }
  },
  methods: {
    splitWords() {
      this.words = this.text.trim().split(/\s+/);
    }
  }
}
</script> -->


<!-- <template>
  <div>
    <label>
      <input type="checkbox" v-model="isChecked">
      !!!!!
    </label>
    <p v-if="isChecked">
      ??????
    </p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      isChecked: false
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <h3>????</h3>
    <label><input type="checkbox" value="Английский" v-model="langs"> Английский</label><br>
    <label><input type="checkbox" value="Испанский" v-model="langs"> Испанский</label><br>
    <label><input type="checkbox" value="Французский" v-model="langs"> Французский</label><br>
    <label><input type="checkbox" value="Немецкий" v-model="langs"> Немецкий</label><br>
    <p>Выбрано: {{ langs }}</p>
  </div>
</template>
<script>
export default {
  data() {
    return {
      langs: []
    }
  }
}
</script> -->


<!-- <template>
  <div>
    <h3>Какие языки вы знаете?</h3>
    <label><input type="checkbox" value="Английский" v-model="langs"> Английский</label><br>
    <label><input type="checkbox" value="Испанский" v-model="langs"> Испанский</label><br>
    <label><input type="checkbox" value="Французский" v-model="langs"> Французский</label><br>
    <label><input type="checkbox" value="Немецкий" v-model="langs"> Немецкий</label><br>
    <h4>Выбранные языки:</h4>
    <ul v-if="langs.length">
      <li v-for="lang in langs" :key="lang">{{ lang }}</li>
    </ul>
  </div>
</template>
<script>
export default {
  data() {
    return {
      langs: []
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <table border="1" cellpadding="8" style="border-collapse: collapse;">
      <thead>
        <tr>
          <th>ID</th>
          <th>Имя</th>
          <th>Зарплата</th>
          <th>Возраст</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.salary }}</td>
          <td>{{ user.age }}</td>
          <td>
            <a href="#" @click.prevent="deleteUser(user.id)">Удалить</a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script>
export default {
  data() {
    return {
      users: [
        {
          id: 1,
          name: 'name1',
          salary: 100,
          age: 30,
        },
        {
          id: 2,
          name: 'name2',
          salary: 200,
          age: 40,
        },
        {
          id: 3,
          name: 'name3',
          salary: 300,
          age: 50,
        },
      ],
    }
  },
  methods: {
    deleteUser(id) {
      this.users = this.users.filter(user => user.id !== id);
    }
  }
}
</script> -->

<!-- <template>
  <div>
    <table border="1" cellpadding="8">
      <thead>
        <tr>
          <th>ID</th>
          <th>Имя</th>
          <th>Зарплата</th>
          <th>Возраст</th>
          <th>Редактировать</th>
          <th>Удалить</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>
            <span v-if="editId !== user.id">{{ user.name }}</span>
            <input v-else v-model="user.name" type="text">
          </td>
          <td>
            <span v-if="editId !== user.id">{{ user.salary }}</span>
            <input v-else v-model.number="user.salary" type="number">
          </td>
          <td>
            <span v-if="editId !== user.id">{{ user.age }}</span>
            <input v-else v-model.number="user.age" type="number">
          </td>
          <td>
            <a href="#" @click.prevent="editId = user.id" v-if="editId !== user.id">
              Редактировать
            </a>
            <a href="#" @click.prevent="editId = null" v-else>
              Сохранить
            </a>
          </td>
          <td>
            <a href="#" @click.prevent="deleteUser(user.id)" style="color: red">
              Удалить
            </a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script>
export default {
  data() {
    return {
      users: [
        { id: 1, name: 'name1', salary: 100, age: 30 },
        { id: 2, name: 'name2', salary: 200, age: 40 },
        { id: 3, name: 'name3', salary: 300, age: 50 },
      ],
      editId: null
    }
  },
  methods: {
    deleteUser(id) {
      this.users = this.users.filter(user => user.id !== id);
    }
  }
}
</script> -->

<!-- КОМПОНЕНТЫ -->

<!-- <template>
  <div class="shopping-app">
    <h1>Список покупок</h1>
    
    <div class="add-form">
      <input 
        v-model="newItem" 
        @keyup.enter="addItem"
        type="text" 
        placeholder=" Добавить товар"
        class="input"
      >
      <button @click="addItem" class="add-btn">+</button>
    </div>

    <div class="counter" v-if="shoppingList.length">
      осталось {{ remainingItems }}
    </div>

    <div class="list">
      <div 
        v-for="item in shoppingList" 
        :key="item.id" 
        class="item"
        :class="{ 'item--done': item.purchased }"
      >
        <label class="item-label">
          <input 
            type="checkbox" 
            :checked="item.purchased"
            @change="toggleItem(item.id)"
            class="checkbox"
          >
          <span class="item-text">{{ item.name }}</span>
        </label>
        
        <button @click="deleteItem(item.id)" class="delete-btn">×</button>
      </div>
    </div>

    <div v-if="!shoppingList.length" class="empty">
      список пуст
    </div>
  </div>
</template>

<script>
export default {
  name: 'ShoppingList',
  data() {
    return {
      newItem: '',
      shoppingList: []
    }
  },
  computed: {
    remainingItems() {
      return this.shoppingList.filter(item => !item.purchased).length
    }
  },
  methods: {
    addItem() {
      const text = this.newItem.trim()
      if (text) {
        this.shoppingList.push({
          id: Date.now(),
          name: text,
          purchased: false
        })
        this.newItem = ''
      }
    },
    toggleItem(id) {
      const item = this.shoppingList.find(item => item.id === id)
      if (item) item.purchased = !item.purchased
    },
    deleteItem(id) {
      this.shoppingList = this.shoppingList.filter(item => item.id !== id)
    }
  }
}
</script>

<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* Однотонный фон для всей страницы */
body {
  background-color: #2c3e50; /* темно-синий фон */
  margin: 0;
  min-height: 100vh;
}

.shopping-app {
  max-width: 400px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: transparent; /* прозрачный фон, чтобы был виден body */
}

h1 {
  font-size: 28px;
  font-weight: 400;
  color: white;
  margin: 0 0 24px 0;
  letter-spacing: -0.5px;
}

.add-form {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.input {
  flex: 1;
  padding: 8px 0;
  border: none;
  border-bottom: 1px solid #eaeaea;
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s;
  background-color: transparent;
  color: white;
}

.input:focus {
  border-bottom-color: wheat;
}

.input::placeholder {
  color: #999;
  font-weight: 300;
}

.add-btn {
  width: 36px;
  height: 36px;
  border: 1px solid #eaeaea;
  border-radius: 50%;
  background: white;
  color: rgb(173, 194, 239);
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.add-btn:hover {
  border-color: #97d2e6;
  color: #000;
}

.counter {
  font-size: 14px;
  color: #a4c6f6;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

/* Список */
.list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px solid #f5f5f5;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}

.item--done .item-text {
  color: #97d2e6;
  text-decoration: line-through;
}

.item-label {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  flex: 1;
}

.checkbox {
  width: 18px;
  height: 18px;
  margin: 0;
  cursor: pointer;
  border: 1px solid #a6c0ee;
  border-radius: 2px;
  appearance: none;
  -webkit-appearance: none;
  transition: background 0.2s;
  background-color: white;
}

.checkbox:checked {
  background: #000;
  border-color: #000;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z'/%3E%3C/svg%3E");
  background-size: 14px;
  background-position: center;
}

.item-text {
  font-size: 16px;
  color: #82b1f3;
}

.delete-btn {
  background: none;
  border: none;
  color: #ccc;
  font-size: 24px;
  cursor: pointer;
  padding: 0 8px;
  line-height: 1;
  transition: color 0.2s;
}

.delete-btn:hover {
  color: #ff4444;
}

.empty {
  text-align: center;
  color: #ccc;
  font-size: 14px;
  padding: 32px 0;
}
</style> -->

<!-- <template>
  <div class="shopping-app">
    <h1>Список покупок</h1>
    
    <div class="add-form">
      <input 
        v-model="newItem" 
        @keyup.enter="addItem"
        type="text" 
        placeholder=" Добавить товар"
        class="input"
      >
      <button @click="addItem" class="add-btn">+</button>
    </div>

    <div class="counter" v-if="shoppingList.length">
      осталось {{ remainingItems }}
    </div>

    <div class="list">
      <div 
        v-for="item in shoppingList" 
        :key="item.id" 
        class="item"
        :class="{ 'item--done': item.purchased }"
      >
        <label class="item-label">
          <input 
            type="checkbox" 
            :checked="item.purchased"
            @change="toggleItem(item.id)"
            class="checkbox"
          >
          <span class="item-text">{{ item.name }}</span>
        </label>
        
        <button @click="deleteItem(item.id)" class="delete-btn">×</button>
      </div>
    </div>

    <div v-if="!shoppingList.length" class="empty">
      список пуст
    </div>
  </div>
</template>

<script>
export default {
  name: 'ShoppingList',
  data() {
    return {
      newItem: '',
      shoppingList: []
    }
  },
  computed: {
    remainingItems() {
      return this.shoppingList.filter(item => !item.purchased).length
    }
  },
  methods: {
    addItem() {
      const text = this.newItem.trim()
      if (text) {
        this.shoppingList.push({
          id: Date.now(),
          name: text,
          purchased: false
        })
        this.newItem = ''
      }
    },
    toggleItem(id) {
      const item = this.shoppingList.find(item => item.id === id)
      if (item) item.purchased = !item.purchased
    },
    deleteItem(id) {
      this.shoppingList = this.shoppingList.filter(item => item.id !== id)
    }
  }
}
</script>

<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* Однотонный фон для всей страницы */
body {
  background-color: #2c3e50; /* темно-синий фон */
  margin: 0;
  min-height: 100vh;
}

.shopping-app {
  max-width: 400px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: transparent; /* прозрачный фон, чтобы был виден body */
}

h1 {
  font-size: 28px;
  font-weight: 400;
  color: white;
  margin: 0 0 24px 0;
  letter-spacing: -0.5px;
}

.add-form {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.input {
  flex: 1;
  padding: 8px 0;
  border: none;
  border-bottom: 1px solid #eaeaea;
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s;
  background-color: transparent;
  color: white;
}

.input:focus {
  border-bottom-color: wheat;
}

.input::placeholder {
  color: #999;
  font-weight: 300;
}

.add-btn {
  width: 36px;
  height: 36px;
  border: 1px solid #eaeaea;
  border-radius: 50%;
  background: white;
  color: rgb(173, 194, 239);
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.add-btn:hover {
  border-color: #97d2e6;
  color: #000;
}

.counter {
  font-size: 14px;
  color: #a4c6f6;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

/* Список */
.list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px solid #f5f5f5;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}

.item--done .item-text {
  color: #97d2e6;
  text-decoration: line-through;
}

.item-label {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  flex: 1;
}

.checkbox {
  width: 18px;
  height: 18px;
  margin: 0;
  cursor: pointer;
  border: 1px solid #a6c0ee;
  border-radius: 2px;
  appearance: none;
  -webkit-appearance: none;
  transition: background 0.2s;
  background-color: white;
}

.checkbox:checked {
  background: #000;
  border-color: #000;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z'/%3E%3C/svg%3E");
  background-size: 14px;
  background-position: center;
}

.item-text {
  font-size: 16px;
  color: #82b1f3;
}

.delete-btn {
  background: none;
  border: none;
  color: #ccc;
  font-size: 24px;
  cursor: pointer;
  padding: 0 8px;
  line-height: 1;
  transition: color 0.2s;
}

.delete-btn:hover {
  color: #ff4444;
}

.empty {
  text-align: center;
  color: #ccc;
  font-size: 14px;
  padding: 32px 0;
}
</style> -->

<!-- <template>
	<User name="john" surn="smit" />
</template>

<script setup>
import User from '/Users/safienebieva/vue-project/src/User.vue' // путь указывается ТОЛЬКО здесь
</script> -->

<!-- <template>
  <div>
    <h1>Список пользователей</h1>
    <User :users="usersList" />
  </div>
</template>

<script setup>
import User from '/Users/safienebieva/vue-project/src/User.vue'
const usersList = ['Иван', 'Мария', 'Петр', 'Анна', 'Елена']
</script> -->

<!-- <template>
  <div>
    <h1>Информация о сотруднике</h1>
    Передаем данные в компонент Employee
    <Employee 
      :name="employeeName"
      :salary="employeeSalary"
      :age="employeeAge"
    />
  </div>
</template>

<script setup>
import Employee from '/Users/safienebieva/vue-project/src/User.vue'

// Свойства родителя с данными о работнике
const employeeName = 'Иван Петров'
const employeeSalary = 75000
const employeeAge = 28
</script> -->

<!-- <template>
  <div>
    <h1>Информация о пользователе</h1>
    <User 
      :name="userName"
      :salary="userSalary"
      :age="userAge"
    />
  </div>
</template>

<script setup>
import User from './Users/safienebieva/vue-project/src/User.vue'
const userName = 'Иван Петров'
const userSalary = 75000
const userAge = 28
</script> -->


<!-- <template>
  <div>
    <h1>Список сотрудников</h1>
    <div class="employees-list">
      <User 
        v-for="user in users" 
        :key="user.id"
        :id="user.id"
        :name="user.name"
        :salary="user.salary"
        :age="user.age"
      />
    </div>
  </div>
</template>

<script>
import User from '/Users/safienebieva/vue-project/src/User.vue'

export default {
  name: 'App',
  components: {
    User
  },
  data() {
    return {
      users: [
        {
          id: 1,
          name: 'name1',
          salary: 100,
          age: 30,
        },
        {
          id: 2,
          name: 'name2',
          salary: 200,
          age: 40,
        },
        {
          id: 3,
          name: 'name3',
          salary: 300,
          age: 50,
        },
      ],
    }
  }
}
</script> -->


<!-- <template>
  <div>
    <p>Счетчик: {{ counter }}</p>
  
    <User 
      :increment="incrementCounter"
      :showMessage="showAlertMessage"
      :reset="resetCounter"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import User from '/Users/safienebieva/vue-project/src/User.vue'
const counter = ref(0)
const message = ref('')
const incrementCounter = () => {
  counter.value++
  message.value = 'Счетчик увеличен!'
}

const showAlertMessage = () => {
  alert('Это сообщение из родительского компонента!')
  message.value = 'Показано alert-сообщение'
}
const resetCounter = () => {
  counter.value = 0
  message.value = 'Счетчик сброшен'
}
</script> -->

<!-- <template>
  <div>
    <h1>Список сотрудников</h1>
    <p class="count">Всего сотрудников: {{ users.length }}</p>
    <div class="employees-list">
      <User 
        v-for="(user, index) in users" 
        :key="user.id"
        :user="user"
        :index="index"
        @remove-user="removeUser"
      />
    </div>
    <p v-if="users.length === 0" class="empty-message">
      Список сотрудников пуст
    </p>
  </div>
</template>

<script>
import User from '/Users/safienebieva/vue-project/src/User.vue'

export default {
  name: 'App',
  components: {
    User
  },
  data() {
    return {
      users: [
        {
          id: 1,
          name: 'Иван Петров',
          salary: 100,
          age: 30,
        },
        {
          id: 2,
          name: 'Мария Смирнова',
          salary: 200,
          age: 40,
        },
        {
          id: 3,
          name: 'Петр Сидоров',
          salary: 300,
          age: 50,
        },
      ]
    }
  },
  methods: {
    removeUser(index) {
      this.users.splice(index, 1)
      
      console.log('Сотрудник удален, осталось:', this.users.length)
    }
  }
}
</script> -->

<template>
  <div>
    <h1>Управление сотрудниками</h1>
    
    <!-- Форма добавления -->
    <div class="form-container">
      <h2>Добавить сотрудника</h2>
      <form @submit.prevent="addUser">
        <div>
          <label>Имя:</label>
          <input type="text" v-model="newUser.name" required>
        </div>
        
        <div>
          <label>Зарплата ($):</label>
          <input type="number" v-model.number="newUser.salary" required min="0">
        </div>
        
        <div>
          <label>Возраст:</label>
          <input type="number" v-model.number="newUser.age" required min="18" max="100">
        </div>
        
        <button type="submit" :disabled="!isFormValid">
          Добавить
        </button>
      </form>
    </div>
    <div>
      <h2>Список сотрудников ({{ users.length }})</h2>
      
      <div v-if="users.length === 0">
        Нет сотрудников
      </div>
      
      <div>
        <User 
          v-for="(user, index) in users" 
          :key="user.id"
          :user="user"
          :index="index"
          @remove-user="removeUser"
        />
      </div>
    </div>
  </div>
</template>

<script>
import User from '/Users/safienebieva/vue-project/src/User.vue'

export default {
  name: 'App',
  components: {
    User
  },
  data() {
    return {
      users: [
        { id: 1, name: 'Иван Петров', salary: 100, age: 30 },
        { id: 2, name: 'Мария Смирнова', salary: 200, age: 40 }
      ],
      newUser: {
        name: '',
        salary: null,
        age: null
      },
      nextId: 3
    }
  },
  computed: {
    isFormValid() {
      return this.newUser.name && 
             this.newUser.salary > 0 && 
             this.newUser.age >= 18 && 
             this.newUser.age <= 100
    }
  },
  methods: {
    addUser() {
      if (!this.isFormValid) return
      
      this.users.push({
        id: this.nextId++,
        name: this.newUser.name,
        salary: this.newUser.salary,
        age: this.newUser.age
      })
      
      this.newUser = { name: '', salary: null, age: null }
      alert('Сотрудник добавлен')
    },
    
    removeUser(index) {
      if (confirm('Удалить сотрудника?')) {
        this.users.splice(index, 1)
      }
    }
  }
}
</script>
