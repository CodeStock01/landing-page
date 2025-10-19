import { Chart } from "chart.js/auto";

export function initChart() {
  // گرفتن canvas ها
  const lineChart = document.getElementById("lineChart").getContext("2d");
  const barChart = document.getElementById("barChart2").getContext("2d");
  const pieChart = document.getElementById("pieChart2").getContext("2d");
//   const doughnutChart = document.getElementById("doughnutChart").getContext("2d");
//   const polarChart = document.getElementById("polarChart").getContext("2d");
//   const radarChart = document.getElementById("radarChart").getContext("2d");
//   const bubbleChart = document.getElementById("bubbleChart").getContext("2d");
//   const scatterChart = document.getElementById("scatterChart").getContext("2d");
//   const mixedChart = document.getElementById("mixedChart").getContext("2d");
  const dataone=[
      {
        label: 'JavaScript',
        data: [65, 66, 66, 66.5, 66],
        borderColor: '#f1c40f',
        backgroundColor: 'rgba(241, 196, 15, 0.2)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Python',
        data: [50, 53, 55, 56.5, 57.9],
        borderColor: '#2ecc71',
        backgroundColor: 'rgba(46, 204, 113, 0.2)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'HTML/CSS',
        data: [60, 61, 61, 61.5, 61.9],
        borderColor: '#e67e22',
        backgroundColor: 'rgba(230, 126, 34, 0.2)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'SQL',
        data: [55, 56, 57, 57.5, 58.6],
        borderColor: '#3498db',
        backgroundColor: 'rgba(52, 152, 219, 0.2)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Java',
        data: [40, 39.5, 39.7, 39.6, 39.5],
        borderColor: '#9b59b6',
        backgroundColor: 'rgba(155, 89, 182, 0.2)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'TypeScript',
        data: [25, 27, 30, 31, 32],
        borderColor: '#1abc9c',
        backgroundColor: 'rgba(26, 188, 156, 0.2)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'C#',
        data: [28, 29, 30, 30.5, 31],
        borderColor: '#34495e',
        backgroundColor: 'rgba(52, 73, 94, 0.2)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Go',
        data: [20, 22, 25, 27, 28],
        borderColor: '#e74c3c',
        backgroundColor: 'rgba(231, 76, 60, 0.2)',
        tension: 0.4,
        fill: true
      }
    ]
  // چارت اول
  new Chart(barChart, {
    type: "bar",
    data: {
      labels: ['2021', '2022', '2023', '2024', '2025'],
      datasets: [
       ...dataone
      ]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: "محبوبیت زبان‌ها (Bar Chart)"
        }
      }
    }
  });
//   const dataone=[
//       {
//         label: 'JavaScript',
//         data: [65, 66, 66, 66.5, 66],
//         borderColor: '#f1c40f',
//         backgroundColor: 'rgba(241, 196, 15, 0.2)',
//         tension: 0.4,
//         fill: true
//       },
//       {
//         label: 'Python',
//         data: [50, 53, 55, 56.5, 57.9],
//         borderColor: '#2ecc71',
//         backgroundColor: 'rgba(46, 204, 113, 0.2)',
//         tension: 0.4,
//         fill: true
//       },
//       {
//         label: 'HTML/CSS',
//         data: [60, 61, 61, 61.5, 61.9],
//         borderColor: '#e67e22',
//         backgroundColor: 'rgba(230, 126, 34, 0.2)',
//         tension: 0.4,
//         fill: true
//       },
//       {
//         label: 'SQL',
//         data: [55, 56, 57, 57.5, 58.6],
//         borderColor: '#3498db',
//         backgroundColor: 'rgba(52, 152, 219, 0.2)',
//         tension: 0.4,
//         fill: true
//       },
//       {
//         label: 'Java',
//         data: [40, 39.5, 39.7, 39.6, 39.5],
//         borderColor: '#9b59b6',
//         backgroundColor: 'rgba(155, 89, 182, 0.2)',
//         tension: 0.4,
//         fill: true
//       },
//       {
//         label: 'TypeScript',
//         data: [25, 27, 30, 31, 32],
//         borderColor: '#1abc9c',
//         backgroundColor: 'rgba(26, 188, 156, 0.2)',
//         tension: 0.4,
//         fill: true
//       },
//       {
//         label: 'C#',
//         data: [28, 29, 30, 30.5, 31],
//         borderColor: '#34495e',
//         backgroundColor: 'rgba(52, 73, 94, 0.2)',
//         tension: 0.4,
//         fill: true
//       },
//       {
//         label: 'Go',
//         data: [20, 22, 25, 27, 28],
//         borderColor: '#e74c3c',
//         backgroundColor: 'rgba(231, 76, 60, 0.2)',
//         tension: 0.4,
//         fill: true
//       }
//     ]
  
  // چارت دوم
//   new Chart(barChart, {
//     type: 'line',
//     data: {
//        labels: ['2021', '2022', '2023', '2024', '2025'],
//       datasets: [
//         ...dataone
//       ]
//     },
//     options: {
//       responsive: true,
//       plugins: {
//         title: {
//           display: true,
//           text: "Demo Line Chart"
//         }
//       },
//       scales: {
//         y: {
//           beginAtZero: true
//         }
//       }
//     }
//   });

  new Chart(pieChart,{
    type:'pie',
    data:{
        datasets:[{
             data: [3.07, 2.78, 2.5, 2, 1.6, 1.3, 1, 1, 0.9, 0.766],
             backgroundColor: ['#3b5998', '#25d366', '#ff0000', '#e4405f', '#69c9d0', '#07c160', '#0088cc', '#0078d4', '#fffc00', '#00a0d1'],
      borderColor: '#fff',
      borderWidth: 2

        }]
    },
  options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'محبوب‌ترین شبکه‌های اجتماعی در سال ۲۰۲۵',
        font: { size: 18 }
      },
      legend: {
        position: 'bottom',
        labels: {
          color: '#000'
        }
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.raw} میلیارد`
        }
      }
    }
  }

  })
}
