export default {
  template: `
  <li>
      <label>
        {{ todoItem.title }}
        <input type="checkbox" v-model="todoItem.isFinished" />
      </label>
    </li>
  `,
  props: { //تعريف الكومبوننت المأخوذة من الاب
    todoItem: Object,
  },
};
