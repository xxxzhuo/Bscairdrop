<template>
  <a-table :dataSource="tableData" :columns="columns" :pagination="pagination" @change="handleTableChange" :scroll="{ x: 1500, y: 1000 }" />
</template>
<script>
import axios from 'axios'
axios.defaults.baseURL = '/api'
import zhCN from "ant-design-vue/es/locale/zh_CN"
export default {
  data() {
    return {
      curr_coin_count_sorter: "ascend",
      zhCN,
      pagination: {
        current: 1,
        pageSize: 100,
        total: 0
      },
      filter_params: {today_adventure_count:null,  reserve_nft: null},

      // 表格数据
      tableData: [],

      columns: [
        {
          title: '地址',
          dataIndex: 'address',
          key: 'address',
          align: 'center'
        },
        {
          title: '以太坊余额',
          dataIndex: 'ethBalance',
          key: 'ethBalance',
          align: 'center'
        },
        {
          title: 'BP余额',
          dataIndex: 'BPBalance',
          key: 'BPBalance',
          align: 'center'
        },
        {
          title: '交易发送时间',
          dataIndex: 'lastSendTxTime',
          key: 'lastSendTxTime',
          align: 'center'
        },

        {
          title: '上次质押时间',
          dataIndex: 'lastCheckinTime',
          key: 'lastCheckinTime',
          align: 'center'
        },
        {
          title: '下次质押时间',
          dataIndex: 'nextCheckinTime',
          key: 'nextCheckinTime',
          align: 'center'
        },
        {
          title: '上次评论时间',
          dataIndex: 'lastCommentTime',
          key: 'lastCommentTime',
          align: 'center'
        },
        {
          title: '下次评论时间',
          dataIndex: 'nextCommentTime',
          key: 'nextCommentTime',
          align: 'center'
        },
        {
          title: '上次同步时间',
          dataIndex: 'lastRefreshTime',
          key: 'lastRefreshTime',
          align: 'center'
        },
        {
          title: '备注',
          dataIndex: 'memo',
          key: 'memo',
          align: 'center'
        }
      ]
    }
  },
  created() {
    this.loadData();
  },
  methods: {
    timestampToTime(timestamp) {
      timestamp = timestamp ? timestamp : null;
      let date = new Date(timestamp);//时间戳为10位需*1000，时间戳为13位的话不需乘1000
      let Y = date.getFullYear() + '-';
      let M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-';
      let D = (date.getDate() < 10 ? '0' + date.getDate() : date.getDate()) + ' ';
      let h = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':';
      let m = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':';
      let s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
      return Y + M + D + h + m + s;
    },

    async loadData() {
      const { current, pageSize } = this.pagination;
      try {
        const response = await axios.get('/info', {
          params: { pageCount: current, pageSize: pageSize},
        });
        const rsp = response.data;
        const data = rsp.data;
        const total = rsp.count;
        // 更新总条数
        this.pagination.total = total;
        // 更新表格数据
        for (let tmp of data) {
          tmp.ethBalance = Number(tmp.ethBalance) / 10 ** 18;
          tmp.BPBalance = Number(tmp.BPBalance) ;
          tmp.nextCheckinTime = this.timestampToTime(tmp.nextCheckinTime * 1000);    
          tmp.lastCheckinTime = this.timestampToTime(tmp.lastCheckinTime * 1000);
          tmp.lastRefreshTime = this.timestampToTime(tmp.lastRefreshTime * 1000);
          tmp.lastSendTxTime = this.timestampToTime(tmp.lastSendTxTime * 1000);
          tmp.lastCommentTime = this.timestampToTime(tmp.lastCommentTime * 1000);
          tmp.nextCommentTime = this.timestampToTime(tmp.nextCommentTime * 1000);
        }
    
        this.tableData = data;
        console.log(JSON);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    },

    handleTableChange(pagination) {
      //console.log("更新了分页参数, 当前页: " + pagination.current + ", 当前页面大小:" + pagination.pageSize)
      // 更新分页参数
      this.pagination.current = pagination.current;
      this.pagination.pageSize = pagination.pageSize;
      this.loadData();
    },
  },

};
</script>