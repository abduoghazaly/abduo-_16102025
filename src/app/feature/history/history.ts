import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts/core';
import { map } from 'rxjs';
import { CommonModule } from '@angular/common';
import { BarChart } from 'echarts/charts';
import { GridComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { Chart } from '../../shared/chart/chart';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { matArrowBackIosNewOutline } from '@ng-icons/material-icons/outline';
echarts.use([BarChart, GridComponent, CanvasRenderer]);

@Component({
  selector: 'app-history',
  imports: [CommonModule, NgxEchartsDirective, NgIcon, RouterLink],
  templateUrl: './history.html',
  providers: [provideEchartsCore({ echarts }), provideIcons({ matArrowBackIosNewOutline })],
})
export class History {
  route = inject(ActivatedRoute);
  chart = inject(Chart);

  currency = this.route.snapshot.paramMap.get('id');

  data = toSignal(this.route.data.pipe(map((x: any) => x?.data?.data)));

  options = computed(() => {
    const dataAxis = Object.keys(this.data());
    const data = dataAxis.map((x) => +this.data()[x].toFixed(2));
    return this.chart.config(dataAxis, data, this.currency ?? '');
  });
}
