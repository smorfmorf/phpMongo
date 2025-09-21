export default {
  template: /* html */ `



     <div class="table-data__nav flex items-center justify-center gap-10">
        <button @click="prevTime" class="bg-red-600 text-white px-5 py-2 rounded hover:bg-red-700 active:bg-red-800">← prev</button>
     <h3>{{pageTitle}}</h3>
        <button @click="nextTime" class="bg-red-600 text-white px-5 py-2 rounded hover:bg-red-700 active:bg-red-800">next →</button>
      </div>


    <div v-if="loading" class="animate-bounce text-4xl font-bold text-center">...</div>

    <div class="table-data relative">
      <div class="table-data__header">
        <div class="table-data__header-item">План</div>
        <div class="table-data__header-item">Фактические данные</div>
      </div>

      <div class="table-data__body">
        <div class="table-data__body-item">

          <!-- Блок обязательных данных -->
          <div class="table-data__body-item__mandatory mandatory">
            <div class="mandatory-station">
              <p>ХБРВ</p>
            </div>  
            <div class="mandatory-all">

              <!-- Заголовок план/факт -->
              <div class="all-header">
                <div class="all-header__title">
                  <div class="all-header__title-plan">PLAN</div>
                  <div class="all-header__title-dat">DAT</div>
                  <div class="all-header__title-nil">NIL</div>
                  <div class="all-header__title-mis">MIS</div>
                  <div class="all-header__title-minus">%-NIL</div>
                  <div class="all-header__title-plus">%+NIL</div>
                </div>
                <div class="all-header__body">
                  <div class="all-header__body-plan">{{ plan }}</div>
                  <div class="all-header__body-dat">{{ DAT }}</div>
                  <div class="all-header__body-nil">{{ NIL }}</div>
                  <div class="all-header__body-mis">{{ plan - DAT - NIL }}</div>
                  <div class="all-header__body-minus">{{ Math.round((DAT / plan) * 100) }}</div>
                  <div class="all-header__body-plus">{{ Math.round(((DAT + NIL) / plan) * 100) }}</div>
                </div>
              </div>

              <!-- Список обязательных станций -->
              <div class="all-body">
                <div v-for="arr in allStations" :key="arr[0].id" class="mandatory-item" :id="arr[0].id">
                  <button @click="selectStation(arr, $event)" class="mandatory-item__stations-name" data-bs-toggle="popover" :title="arr[3]">
                    {{ arr[0] }}
                  </button>
                </div>
                <button class="mandatory-add btn btn-info" @click="addMandatory">+</button>
              </div>
            </div>                       
          </div>

          <!-- Блок станций: опоздавшие, без данных, обновления -->
          <div class="table-data__body-item__stations mandatory">
            <div class="mandatory-header">
              <div class="mandatory-header__late">Опоздавшие</div>
              <div class="mandatory-header__hidden">Без в/д</div>
              <div class="mandatory-header__update">Обновления</div>
            </div>



            <div class="mandatory-body">

              <!-- Опоздавшие -->
              <div class="mandatory-body__late">
                <div class="stations">
                  <div  v-for="l in lates" :key="l[0]" class="stations-item" :id="l[0]" v-if="lates.length > 0">
                    <button class="mandatory-item__stations-name p-1 border rounded-xl bg-white" data-bs-toggle="popover" :stationname="l[2]">{{ l[0] }}</button>
                  </div>
                  <div v-else class="stations-item">нет данных</div>
                </div>
              </div>

              <!-- Без визуализации -->
              <div class="mandatory-body__hidden">
                <div class="stations">
                  <div v-for="n in noVisual" :key="n[0]" class="stations-item" :id="n[0]">
                    <button class="mandatory-item__stations-name p-1 border rounded-xl bg-white" data-bs-toggle="popover" :stationname="n[1]">{{ n[0] }}</button>
                  </div>
                </div>
              </div>

              <!-- Обновления -->
              <div class="mandatory-body__update">
                <div class="stations">
                  <div v-for="u in updates" :key="u[0]" class="stations-item" :id="u[0]">
                    <button class="mandatory-item__stations-name p-1 border rounded-xl bg-white" data-bs-toggle="popover" :stationname="u[1]">{{ u[0] }}</button>
                  </div>
                </div>
              </div>

            </div>  

            <!-- Новый блок "нет данных" -->
            <div class="mandatory-header w-[33.3333%]! justify-center! font-bold!">
              <div class="mandatory-header__noData ">Без данных</div>
            </div>
            <div class="mandatory-body w-[33.3333%]! border-r-1 ">
              <div class="mandatory-body__noData">
                <div class=" grid grid-cols-5 gap-1">
                  <div v-for="nd in noData" :key="nd[0]" class="stations-item" :id="nd[0]">
                    <button class="mandatory-item__stations-name p-1 border rounded-xl bg-white" data-bs-toggle="popover" :stationname="nd[1]">{{ nd[0] }}</button>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    
    
      
          <div ref="popover" v-if="showModal" id="pingTelnetPopover" :style="{
                    top: popoverPosition.top + 'px',
                    left: popoverPosition.left + 'px',
                    opacity: '90%'
                }">
                <div class="bg-slate-100 border-b border-gray-200 grid mb-2">
                 <b>Станция: {{ currentPopoverStationArr[0] }} - {{ currentPopoverStationArr[3] }}</b>
                 <div class="flex flex-col gap-1">
                   <p>DAT: {{ currentPopoverStationArr[1] || ""}}</p>
                   <p>NIL: {{ currentPopoverStationArr[2] || ""}}</p>
                 </div>
                </div>
                <button type="button" class="btn btn-danger w-full" @click="showModal = false">Закрыть</button>
          </div>

    
      </div>




  `,
  data() {
    return {
      baseURL: window.location.origin,
      loading: true,

      currentPopoverStationArr: null,
      showModal: false,

      plan: 88,
      DAT: 0,
      NIL: 0,
      lates: [
        ["30499", "", "Тында"],
        ["30683", "", "Ерофей Павлович"],
      ],
      noData: [
        ["30499", "Тында"],
        ["30683", "Ерофей Павлович"],
        ["30692", "Сковородино"],
        ["31168", "Аян"],
        ["31253", "Бомнак"],
        ["31295", "Магдагачи"],
        ["31300", "Зея"],
        ["31329", "Экимчан"],
        ["31348", "Бурукан"],
        ["31369", "Николаевск-на-Амуре"],
        ["31371", "Черняево"],
        ["31416", "Им.Полины Осипенко"],
      ],
      updates: [["31416", "Им.Полины Осипенко"]],
      noVisual: [["31416", "Им.Полины Осипенко"]],

      pageTitle: "Данные загружаются",
      time: null,

      missingBlock: [
        { id: "3049911", name: "Тында" },
        { id: "30683", name: "Ерофей Павлович" },
      ],

      allStations: [],
    };
  },
  mounted() {
    // первый рендер за ближайший предыдущий 3-часовой интервал
    this.time = this.roundToPrev3Hours(new Date());
    this.loadData();
    document.addEventListener("click", this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener("click", this.handleClickOutside);
  },
  methods: {
    selectStation(station, event) {
      event.stopPropagation();
      this.currentPopoverStationArr = station;
      this.showModal = false;

      // Родительский контейнер (тот, что relative)
      const container = document.querySelector(".table-data");
      const containerRect = container.getBoundingClientRect();

      this.popoverPosition = {
        top: event.clientY - containerRect.top + 10,
        left: event.clientX - containerRect.left + 10,
      };

      console.log(station);
      this.showModal = true;
    },

    handleClickOutside(event) {
      const popover = this.$refs.popover;
      if (popover && !popover.contains(event.target)) {
        this.showModal = false;
      }
    },

    // округляем время вниз до ближайшего предыдущего 3-часового интервала
    roundToPrev3Hours(date) {
      const h = date.getUTCHours();
      const rounded = Math.floor(h / 3) * 3;
      const d = new Date(date);
      d.setUTCHours(rounded, 0, 0, 0);
      return d;
    },

    async loadData() {
      if (!this.time) return;

      this.loading = true;

      const timeStr = this.time.toISOString().replace(/\.\d{3}Z$/, "Z");
      const { data } = await axios.get(
        `${this.baseURL}/server/getPlanDataLocal.php`,
        {
          params: { time: timeStr },
        }
      );
      if (data.error) return alert("Ошибка при загрузке данных", data.error);
      this.plan = data.plan;
      this.DAT = data.DAT;
      this.NIL = data.NIL;
      this.updates = data.updates;
      this.noVisual = data.noVisual;
      this.pageTitle = data.pageTitle;

      //! Разделяем станции по категориям

      // кто без данных
      this.noData = data.noData || [];

      // кто опоздал только с данными
      this.lates = data.lates.filter((station) => station[1] !== "");

      // Это впринципе не нужно, но пусть будет
      this.missingBlock = data.lates
        .filter((station) => station[1] === "") // без DAT
        .map((station) => ({ id: station[0], name: station[2] }));

      const lateIds = this.lates.map((l) => l[0]); // ["31829", "31873"]
      const noDataIds = this.noData.map((l) => l[0]);

      this.allStations = data.stationsDetails;

      console.log(this.allStations);

      this.loading = false;
    },

    prevTime() {
      this.time = new Date(this.time.getTime() - 3 * 60 * 60 * 1000);
      this.loadData();
    },
    nextTime() {
      this.time = new Date(this.time.getTime() + 3 * 60 * 60 * 1000);
      this.loadData();
    },
    addMandatory() {
      console.log("Добавить элемент");
    },
  },
};
