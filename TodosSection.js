import TodosList from "./Components/TodosList.js"; //contain item + tag files
import TodosAdd from "./Components/TodosAdd.js";

export default {
  components: { TodosList, TodosAdd },
  template: 
  `
  <h1 class="main-title">Todo App By Omar Kashlan</h1>

  <todos-add @addToArray="add"></todos-add>

  <todos-list title="Working On It" className="workingOn" v-bind:todoArray="WorkingOn"></todos-list>
  
  <todos-list title="Finished" className="finished" v-bind:todoArray="Finished"></todos-list>
  `,

  data() {
    return {
      todos: [
        {
          id: 1,
          title: "Do Your English Homework",
          isFinished: true,
          tag: "School",
        },
        { id: 2, title: "Study for history exam", isFinished: false, tag: "School" },
        { id: 3, title: "Watch AOT last episode", isFinished: true, tag: "Entertainment" },
        { id: 4, title: "Meeting with your boss", isFinished: false, tag: "Work" },
        { id: 5, title: "Play PlayStation with your friends", isFinished: false, tag: "Entertainment" },
        { id: 6, title: "Call your mother", isFinished: true, tag: "Work" },

      ],
    };
  },


  computed: {
    WorkingOn() {
      return this.todos.filter((todoItem) => !todoItem.isFinished);
    },
    Finished() {
      return this.todos.filter((todoItem) => todoItem.isFinished);
    },
  },


  methods: {
    add(addTitle, addTag) {
      this.todos.push({
        id: this.todos.length + 1,
        title: addTitle,
        isFinished: false,
        tag: addTag,
      });
    },
  },
};