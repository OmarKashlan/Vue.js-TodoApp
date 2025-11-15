//يلي عم يصير انه انا عم اختار تاغ من القائمة وهي بتتواصل مع الاب عن طريق افينت ومنه ف الاب بيقدر يغير التاغ يلي انا مختاره



export default {
  template: 
  `
  <button :class="{'active': currentTag === tag}" @click="$emit('update:currentTag' ,tag)" v-for="tag in tags"> {{ tag }} </button>
  `,

  props: {
    initalTags: Array,
    currentTag: String,
  },
  
  computed: {
    tags() {
      return ["No Tag", ...new Set(this.initalTags)];
    },
  },
};

////////////////////////////////////////////////////////
