import { Injectable } from '@angular/core';
import * as echarts from 'echarts';

@Injectable({
  providedIn: 'root',
})
export class Chart {
  config(dataAxis: string[], data: number[], title: string) {
    // let yMax = 500;
    // let dataShadow = [];

    // for (let i = 0; i < data.length; i++) {
    //   dataShadow.push(yMax);
    // }

    let options = {
      title: {
        text: title,
      },
      tooltip: { show: true },
      xAxis: {
        data: dataAxis,
        axisLabel: {
          inside: true,
          color: '#fff',
        },
        axisTick: {
          show: false,
        },
        axisLine: {
          show: false,
        },
        z: 10,
      },
      yAxis: {
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#999',
        },
      },
      dataZoom: [
        {
          type: 'inside',
        },
      ],
      series: [
        // {
        //   // For shadow
        //   type: 'bar',
        //   itemStyle: {
        //     color: 'rgba(0,0,0,0.05)',
        //   },
        //   barGap: '-100%',
        //   barCategoryGap: '40%',
        //   data: dataShadow,
        //   animation: false,
        // },
        {
          type: 'bar',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#c483f6ff' },
              { offset: 0.5, color: '#9d18f0ff' },
              { offset: 1, color: '#6b18f0ff' },
            ]),
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#6b18f0ff' },
                { offset: 0.7, color: '#9d18f0ff' },
                { offset: 1, color: '#c483f6ff' },
              ]),
            },
          },
          data,
        },
      ],
    };

    return options;
  }
}
