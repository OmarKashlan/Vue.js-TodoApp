//يلي عم يصير انه عم يكون في فيلتر بحيث يعمل فلترة حسب التاغ المختار بحيث يتم التفاعل بين التاغ والعنصر


import TodosItem from "./TodosItem.js"; //جلب عنصر من مكان اخر
import TodosTag from "./TodosTag.js"; //جلب التاغ من عنصر اخر

export default {
  components: {
    TodosItem,
    TodosTag,
  },
  template: `
  <div :class="className" v-if="todoArray.length">
  <h1>{{ title }}</h1>

  <todos-tag v-model:currentTag="currentTag" :initalTags="todoArray.map(nothing=>nothing.tag)"></todos-tag>

  <ul>
    <todos-item v-for="todo in filteredArray" :key="todo.id" :todoItem="todo"></todos-item>
  </ul>
  
</div>
  `,

  props: {
    title: String,
    todoArray: Array, //مصفوفة لل todo
    className: String, //مشان الcss
  },

  data() {
    return {
      currentTag: "No Tag",
    };
  },

  computed: {
    filteredArray() { //تصفية حسب الشيء
      if (this.currentTag === "No Tag") return this.todoArray;
      return this.todoArray.filter((nothing) => nothing.tag === this.currentTag);
    },
  },
};
