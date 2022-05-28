import React, { PureComponent } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  {
    name: 'year 1',
    uv: 4000,
    trees: 2400,
    amt: 2400,
  },
  {
    name: 'year 2',
    uv: 3000,
    trees: 1398,
    amt: 2210,
  },
  {
    name: 'year 3',
    uv: 2000,
    trees: 9800,
    amt: 2290,
  },
  {
    name: 'year 4',
    uv: 2780,
    trees: 3908,
    amt: 2000,
  },
  {
    name: 'year 5',
    uv: 1890,
    trees: 4800,
    amt: 2181,
  },
  {
    name: 'year 6',
    uv: 2390,
    trees: 3800,
    amt: 2500,
  },
  {
    name: 'year 7',
    uv: 3490,
    trees: 4300,
    amt: 2100,
  },
];

export default class Example extends PureComponent {

  render() {
    return (
        <div className="linegraphresponsive">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          width={500}
          height={300}
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
          barSize={20}
        >
          <XAxis dataKey="name" scale="point" padding={{ left: 10, right: 10 }} />
          <YAxis
           label={{ value: 'Numer of trees saved', angle: -90, position: 'insideLeft' ,textAnchor: 'middle' ,stroke:"transparent" ,strokeWidth:1}}
            />
          <Tooltip />
          <Legend iconSize={'0.5rem'} iconType={'circle'}/>
          <Bar dataKey="trees" fill="#8884d8" background={{ fill: '#eee' }} />
        </BarChart>
      </ResponsiveContainer>
      </div>
    );
  }
}
