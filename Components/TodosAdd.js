//بالمختصر هون واجهة لأضافة العناصر والقيام باحداث لجعل الاب يعمل التغييرات

export default {
  template:
    `<form v-on:submit.prevent="newTodoToadd">
  <input type="text" class="addTodo" v-model="todoNew" placeholder="Have a Math Homework To Do?">
  <input type="text"  class="addTag" v-model="newtagToadd" placeholder="Type a Tag">
  <input type="submit" value="ADD IT🔥">
  </form>`,

  data() { //الحالة الاولية للبيانات
    return {
      todoNew: "",
      newtagToadd: "",
    };
  },

  methods: { //الطرق
    newTodoToadd() {
      if (!this.todoNew) { //اذا كانت فارغة
        alert("Please Don't leave the input blank!");
        return;
      }
      this.$emit("addToArray", this.todoNew, this.newtagToadd); //بضيف للمفصفوفة الشي يلي كتبته
      this.todoNew = "";
      this.newtagToadd = "";
    },
  },
};
