export default {
  name: "PlanContent",
  template: /* html */ `
    <div class="plan container grid bg-white shadow-lg shadow-black ">
      <div class="plan-header">
        <h6>Зам.Начальника ОГСН М.В.Герасимовой</h6>
        <h6>Начальнику ССИ Е.П.Громову</h6>
      </div>

      <h5>Сведения о работе сети (<span>{{ todayDate }}</span>)</h5>

      <div class="plan-content">
        <div class="plan-info ">
          По сведениям, имеющимся в отделе метеорологии по состоянию на 
          <span>{{ todayDate }}</span>, выполнение плановых работ
          по метеонаблюдениям в марте 2023 г. на 93,0% , на постах – 95,6 %,
          на актинометрических пунктах – 78,8%, по теплобалансовым наблюдениям –90%.
        </div>

        <!-- Метеонаблюдения -->
        <div class="plan-item bg-[#e7ebf0] p-6">
          <p class="text-xl font-bold mb-2">Метеорологические наблюдения:</p>
          <div class="p-normal flex items-center gap-2">
            <p >Станций с метеонаблюдениями – </p>
            <input v-model="stPost" class="form-control st-post w-[100px]!">
          </div>

          <div class="station-header  ">
            <button class="form-control meteo-add" @click="addMeteo"><i class="bi bi-plus"></i></button>
          </div>

          <form class="meteo-form ">
            <div v-for="(item, index) in meteoList" :key="index" class="meteo-form__field ">
              <select v-model="item.station" class="form-control">
                 <option disabled value="">Выберите станцию</option>
                <option v-for="(city, i) in selectCity" :key="i">{{ city }}</option>
              </select>
              <textarea v-model="item.comment" class="form-control"></textarea>
              <button type="button" @click="removeMeteo(index)" class="delete-meteo"><i class="bi bi-trash"></i></button>
            </div>
          </form>
        </div>

        <!-- АМК -->
        <div class="plan-item">
          <p>По АМК в качестве основных СИ для режимных обобщений работали {{ selectedStations.length }} станций:</p>
          <div class="select-st">
            <select v-model="selectedStations" multiple class="form-control">
              <option v-for="(st, i) in stations" :key="i">{{ st }}</option>
            </select>
          </div>
        </div>

        <!-- Приборы -->
        <div class="plan-item">
          <div class="station-header">
            <p>Данные по приборам:</p>
            <button class="form-control wind-add" @click="addWind"><i class="bi bi-plus"></i></button>
          </div>
          <form class="wind-form">
            <div v-for="(item, index) in windList" :key="index" class="wind-form__field">
              <select v-model="item.param" class="form-control">
                <option v-for="(opt, i) in windSelect" :key="i">{{ opt }}</option>
              </select>
              <textarea v-model="item.comment" class="form-control"></textarea>
              <button type="button" @click="removeWind(index)" class="delete-wind"><i class="bi bi-trash"></i></button>
            </div>
          </form>
        </div>

        <!-- Резерв -->
        <div class="plan-item">
          <div class="station-header">
            <p>Нет резервных приборов на станциях:</p>
            <button class="form-control reserve-add" @click="addReserve"><i class="bi bi-plus"></i></button>
          </div>
          <form class="reserve-form">
            <div v-for="(text, index) in reserveList" :key="index" class="reserve-form__field">
              <textarea v-model="reserveList[index]" class="form-control"></textarea>
              <button type="button" @click="removeReserve(index)" class="delete-reserve"><i class="bi bi-trash"></i></button>
            </div>
          </form>
        </div>

        <!-- Флюгеры -->
        <div class="plan-item">
          <div class="station-header">
            <p>Невозможно обеспечить уход за флюгерами:</p>
            <button class="form-control vane-add" @click="addVane"><i class="bi bi-plus"></i></button>
          </div>
          <form class="vane-form">
            <div v-for="(text, index) in vaneList" :key="index" class="vane-form__field">
              <textarea v-model="vaneList[index]" class="form-control"></textarea>
              <button type="button" @click="removeVane(index)" class="delete-vane"><i class="bi bi-trash"></i></button>
            </div>
          </form>
        </div>

        <!-- Separate -->
        <div class="plan-item">
          <div class="station-header">
            <p>Не велись наблюдения на станциях по отдельным видам:</p>
            <button class="form-control separate-add" @click="addSeparate"><i class="bi bi-plus"></i></button>
          </div>
          <form class="separate-form">
            <div v-for="(param, pi) in separateList" :key="pi" class="separate-form__field">
              <select v-model="param.param" class="form-control">
                <option v-for="(sep, i) in separateStations" :key="i">{{ sep }}</option>
              </select>

              <button type="button" @click="addSeparateStation(pi)" class="add-separate__item full-add">добавить станцию</button>
              <div class="separate__stations-item">
                <div v-for="(st, si) in param.stations" :key="si" class="separate__item">
                  <select v-model="st.station" class="form-control">
                    <option v-for="(s, i) in stations" :key="i">{{ s }}</option>
                  </select>
                  <textarea v-model="st.comment" class="form-control"></textarea>
                  <button type="button" @click="removeSeparateStation(pi, si)" class="delete-separate"><i class="bi bi-trash"></i></button>
                </div>
              </div>

              <button type="button" @click="removeSeparate(pi)" class="delete-separate full-delete">удалить параметр со станциями</button>
            </div>
          </form>
        </div>

        <!-- Снегосъемка -->
        <div class="plan-item">
          <p>Не проведена снегосъемка:</p>
          <textarea v-model="snowDate" class="form-control snow-date"></textarea>
        </div>

        <!-- Посты -->
        <div class="plan-item posts">
          <p>Постов с метеонаблюдениями:</p>
          <input v-model="meteoPost" class="form-control meteo-post">
        </div>

        <!-- Актинометрия -->
        <div class="plan-item">
          <p>Актинометрические и теплобалансовые наблюдения:</p>
          <div class="acti">
            <span>Актинометрических пунктов </span>
            <input v-model="actiPost" class="form-control acti-post">
          </div>
        </div>

        <!-- Интегрирование -->
        <div class="plan-item">
          <p>Интегрирование:</p>
          <textarea v-model="integration" class="form-control integration"></textarea>
        </div>

        <!-- Неполная регистрация -->
        <div class="plan-item">
          <div class="station-header">
            <p>Неполная регистрация:</p>
            <button class="form-control registr-add" @click="addRegistr"><i class="bi bi-plus"></i></button>
          </div>
          <form class="registr-form">
            <div v-for="(item, index) in registrList" :key="index" class="registr-form__field">
              <select v-model="item.station" class="form-control">
                <option v-for="(city, i) in selectCity" :key="i">{{ city }}</option>
              </select>
              <textarea v-model="item.comment" class="form-control"></textarea>
              <button type="button" @click="removeRegistr(index)" class="delete-registr"><i class="bi bi-trash"></i></button>
            </div>
          </form>
        </div>

        <!-- Срочные наблюдения -->
        <div class="plan-item">
          <div class="station-header">
            <p>Срочные наблюдения:</p>
            <button class="form-control view-add" @click="addView"><i class="bi bi-plus"></i></button>
          </div>
          <form class="view-form">
            <div v-for="(item, index) in viewList" :key="index" class="view-form__field">
              <select v-model="item.station" class="form-control">
                <option v-for="(st, i) in stations" :key="i">{{ st }}</option>
              </select>
              <textarea v-model="item.comment" class="form-control"></textarea>
              <button type="button" @click="removeView(index)" class="delete-view"><i class="bi bi-trash"></i></button>
            </div>
          </form>
        </div>

        <!-- Теплобалансовые -->
        <div class="plan-item">
          <div class="station-header">
            <p>Теплобалансовые наблюдения:</p>
            <button class="form-control hot-add" @click="addHot"><i class="bi bi-plus"></i></button>
          </div>
          <form class="hot-form">
            <div v-for="(item, index) in hotList" :key="index" class="hot-form__field">
              <select v-model="item.station" class="form-control">
                <option v-for="(st, i) in stations" :key="i">{{ st }}</option>
              </select>
              <textarea v-model="item.comment" class="form-control"></textarea>
              <button type="button" @click="removeHot(index)" class="delete-hot"><i class="bi bi-trash"></i></button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  data() {
    return {
      stPost: "",
      meteoPost: "",
      actiPost: "",
      snowDate: "",
      integration: "",
      stations: ["Станция 1", "Станция 2"],
      selectCity: ["Город 1", "Город 2"],
      windSelect: ["Анемометр", "Барометр"],
      separateStations: ["Температура", "Ветер"],

      meteoList: [],
      windList: [],
      reserveList: [],
      vaneList: [],
      separateList: [],
      registrList: [],
      viewList: [],
      hotList: [],
      selectedStations: [],
    };
  },
  computed: {
    todayDate() {
      const d = new Date();
      return d.toLocaleDateString("ru-RU");
    },
  },
  methods: {
    // Метео
    addMeteo() {
      this.meteoList.push({ station: "", comment: "" });
    },
    removeMeteo(i) {
      this.meteoList.splice(i, 1);
    },

    // Ветер
    addWind() {
      this.windList.push({ param: "", comment: "" });
    },
    removeWind(i) {
      this.windList.splice(i, 1);
    },

    // Резерв
    addReserve() {
      this.reserveList.push("");
    },
    removeReserve(i) {
      this.reserveList.splice(i, 1);
    },

    // Флюгеры
    addVane() {
      this.vaneList.push("");
    },
    removeVane(i) {
      this.vaneList.splice(i, 1);
    },

    // Separate
    addSeparate() {
      this.separateList.push({ param: "", stations: [] });
    },
    removeSeparate(i) {
      this.separateList.splice(i, 1);
    },
    addSeparateStation(pi) {
      this.separateList[pi].stations.push({ station: "", comment: "" });
    },
    removeSeparateStation(pi, si) {
      this.separateList[pi].stations.splice(si, 1);
    },

    // Регистрация
    addRegistr() {
      this.registrList.push({ station: "", comment: "" });
    },
    removeRegistr(i) {
      this.registrList.splice(i, 1);
    },

    // Срочные
    addView() {
      this.viewList.push({ station: "", comment: "" });
    },
    removeView(i) {
      this.viewList.splice(i, 1);
    },

    // Теплобалансовые
    addHot() {
      this.hotList.push({ station: "", comment: "" });
    },
    removeHot(i) {
      this.hotList.splice(i, 1);
    },
  },
};
