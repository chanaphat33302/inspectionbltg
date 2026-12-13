// Inspection schema per system (copied from machine_monitoring_inspection_webapp_boiler_tg.html)
const SYSTEMS = [
  {
    id: 'belt',
    name: 'Belt Conveyor',
    thaiName: 'สายพานลำเลียง (Belt)',
    excelSheet: 'SumBelt',
    icon: 'arrow-right-circle',
    groups: [
      {
        id: 'gb_de', title: 'Gear Box DE', type: 'numeric', cols: 4,
        fields: [
          { key: 'gb_de_h', label: 'H (mm/s)', short: 'DE H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_de_v', label: 'V (mm/s)', short: 'DE V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_de_a', label: 'A (mm/s)', short: 'DE A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_de_t', label: 'Temp (°C)', short: 'DE T', unit: '°C', critGt: 80 },
        ]
      },
      {
        id: 'gb_nde', title: 'Gear Box NDE', type: 'numeric', cols: 4,
        fields: [
          { key: 'gb_nde_h', label: 'H (mm/s)', short: 'NDE H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_nde_v', label: 'V (mm/s)', short: 'NDE V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_nde_a', label: 'A (mm/s)', short: 'NDE A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_nde_t', label: 'Temp (°C)', short: 'NDE T', unit: '°C', critGt: 80 },
        ]
      },
      {
        id: 'motor_de', title: 'Motor DE & น้ำมันเกียร์', type: 'mixed', cols: 4,
        fields: [
          { key: 'm_h', label: 'Motor H (mm/s)', short: 'M H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_v', label: 'Motor V (mm/s)', short: 'M V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_a', label: 'Motor A (mm/s)', short: 'M A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_t', label: 'Motor Temp (°C)', short: 'M T', unit: '°C', critGt: 80 },
          { key: 'oil_pct', label: 'น้ำมันเกียร์ (%)', short: 'Oil%', unit: '%', warnLt: 50, critLt: 30 },
          { key: 'bolt_nut', label: 'Bolt / Nut', short: 'Bolt', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
        ]
      },
      {
        id: 'pulleys', title: 'Bearing Pulley Temp L / R (°C, เกณฑ์ ≤ 65°C)', type: 'numeric', collapsible: true, cols: 4,
        fields: [
          { key: 'p_drv_l', label: 'Drive L', short: 'Drv L', unit: '°C', critGt: 65 },
          { key: 'p_drv_r', label: 'Drive R', short: 'Drv R', unit: '°C', critGt: 65 },
          { key: 'p_sn1_l', label: 'Snub 1 L', short: 'Sn1 L', unit: '°C', critGt: 65 },
          { key: 'p_sn1_r', label: 'Snub 1 R', short: 'Sn1 R', unit: '°C', critGt: 65 },
          { key: 'p_pr1_l', label: 'Pressure 1 L', short: 'Pr1 L', unit: '°C', critGt: 65 },
          { key: 'p_pr1_r', label: 'Pressure 1 R', short: 'Pr1 R', unit: '°C', critGt: 65 },
          { key: 'p_pr2_l', label: 'Pressure 2 L', short: 'Pr2 L', unit: '°C', critGt: 65 },
          { key: 'p_pr2_r', label: 'Pressure 2 R', short: 'Pr2 R', unit: '°C', critGt: 65 },
          { key: 'p_ten_l', label: 'Tension L', short: 'Ten L', unit: '°C', critGt: 65 },
          { key: 'p_ten_r', label: 'Tension R', short: 'Ten R', unit: '°C', critGt: 65 },
          { key: 'p_sn3_l', label: 'Snub 3 L', short: 'Sn3 L', unit: '°C', critGt: 65 },
          { key: 'p_sn3_r', label: 'Snub 3 R', short: 'Sn3 R', unit: '°C', critGt: 65 },
          { key: 'p_sn4_l', label: 'Snub 4 L', short: 'Sn4 L', unit: '°C', critGt: 65 },
          { key: 'p_sn4_r', label: 'Snub 4 R', short: 'Sn4 R', unit: '°C', critGt: 65 },
          { key: 'p_ret_l', label: 'Return L', short: 'Ret L', unit: '°C', critGt: 65 },
          { key: 'p_ret_r', label: 'Return R', short: 'Ret R', unit: '°C', critGt: 65 },
          { key: 'p_sn2_l', label: 'Snub 2 L', short: 'Sn2 L', unit: '°C', critGt: 65 },
          { key: 'p_sn2_r', label: 'Snub 2 R', short: 'Sn2 R', unit: '°C', critGt: 65 },
        ]
      },
      {
        id: 'visual', title: 'การตรวจเช็คด้วยสายตา / เสียง (Visual Check)', type: 'check', cols: 2,
        fields: [
          { key: 'chk_coupling', label: 'Coupling', short: 'Cpl', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_chain_lub', label: 'โซ่ขับ - สารหล่อลื่น', short: 'โซ่หล่อลื่น', type: 'check', okLabel: 'ไม่แห้ง (/)', badLabel: 'แห้ง (x)' },
          { key: 'chk_chain_ten', label: 'โซ่ขับ - ความตึง', short: 'โซ่ตึง', type: 'check', okLabel: 'ตึง (/)', badLabel: 'หย่อน (x)' },
          { key: 'chk_belt_ten', label: 'สายพาน - ความตึง', short: 'สายพานตึง', type: 'check', okLabel: 'ตึง (/)', badLabel: 'หย่อน (x)' },
          { key: 'chk_belt_cond', label: 'สายพาน - สภาพ', short: 'สภาพสายพาน', type: 'check', okLabel: 'ไม่ขาด (/)', badLabel: 'ขาด (x)' },
          { key: 'chk_belt_run', label: 'สายพาน - การวิ่ง', short: 'การวิ่ง', type: 'check', okLabel: 'ไม่ Slide (/)', badLabel: 'Slide (x)' },
          { key: 'chk_rc_sound', label: 'Roller Carrier - เสียง', short: 'RC เสียง', type: 'check', okLabel: 'ไม่มีเสียง (/)', badLabel: 'มีเสียง (x)' },
          { key: 'chk_rc_spin', label: 'Roller Carrier - การหมุน', short: 'RC หมุน', type: 'check', okLabel: 'หมุน (/)', badLabel: 'ไม่หมุน (x)' },
          { key: 'chk_rr_sound', label: 'Roller Return - เสียง', short: 'RR เสียง', type: 'check', okLabel: 'ไม่มีเสียง (/)', badLabel: 'มีเสียง (x)' },
          { key: 'chk_rr_spin', label: 'Roller Return - การหมุน', short: 'RR หมุน', type: 'check', okLabel: 'หมุน (/)', badLabel: 'ไม่หมุน (x)' },
        ]
      }
    ],
    summaryGroups: [
      { title: 'Gear Box DE', keys: ['gb_de_h', 'gb_de_v', 'gb_de_a', 'gb_de_t'] },
      { title: 'Gear Box NDE', keys: ['gb_nde_h', 'gb_nde_v', 'gb_nde_a', 'gb_nde_t'] },
      { title: 'Oil', keys: ['oil_pct'] },
      { title: 'Motor DE', keys: ['m_h', 'm_v', 'm_a', 'm_t'] },
      { title: 'Drive Pulley', keys: ['p_drv_l', 'p_drv_r'] },
      { title: 'Visual', keys: ['chk_coupling', 'chk_belt_run', 'chk_rc_spin'] }
    ],
    trendVib: { keys: ['gb_de_h', 'gb_de_v', 'm_h', 'm_v'], labels: ['GB DE H', 'GB DE V', 'Motor H', 'Motor V'], warn: 4.5, crit: 7.1 },
    trendTemp: { keys: ['gb_de_t', 'gb_nde_t', 'm_t', 'p_drv_l'], labels: ['GB DE °C', 'GB NDE °C', 'Motor °C', 'Drive L °C'], crit: 80 }
  },
  {
    id: 'slat',
    name: 'Slat Conveyor',
    thaiName: 'สแลตคอนเวเยอร์ (Slat)',
    excelSheet: 'SumSlat',
    icon: 'layers',
    groups: [
      {
        id: 'gb_de', title: 'Gear Box DE', type: 'numeric', cols: 4,
        fields: [
          { key: 'gb_de_h', label: 'H (mm/s)', short: 'DE H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_de_v', label: 'V (mm/s)', short: 'DE V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_de_a', label: 'A (mm/s)', short: 'DE A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_de_t', label: 'Temp (°C)', short: 'DE T', unit: '°C', critGt: 80 },
        ]
      },
      {
        id: 'gb_nde', title: 'Gear Box NDE', type: 'numeric', cols: 4,
        fields: [
          { key: 'gb_nde_h', label: 'H (mm/s)', short: 'NDE H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_nde_v', label: 'V (mm/s)', short: 'NDE V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_nde_a', label: 'A (mm/s)', short: 'NDE A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'gb_nde_t', label: 'Temp (°C)', short: 'NDE T', unit: '°C', critGt: 80 },
        ]
      },
      {
        id: 'motor_de', title: 'Motor DE & น้ำมันเกียร์', type: 'mixed', cols: 4,
        fields: [
          { key: 'm_h', label: 'Motor H (mm/s)', short: 'M H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_v', label: 'Motor V (mm/s)', short: 'M V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_a', label: 'Motor A (mm/s)', short: 'M A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_t', label: 'Motor Temp (°C)', short: 'M T', unit: '°C', critGt: 80 },
          { key: 'oil_pct', label: 'น้ำมันเกียร์ (%)', short: 'Oil%', unit: '%', warnLt: 50, critLt: 30 },
          { key: 'bolt_nut', label: 'Bolt / Nut', short: 'Bolt', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
        ]
      },
      {
        id: 'shafts', title: 'Bearing Shaft Temp (°C, เกณฑ์ ≤ 65°C)', type: 'numeric', cols: 4,
        fields: [
          { key: 'drv_l', label: 'Drive Shaft L', short: 'Drv L', unit: '°C', critGt: 65 },
          { key: 'drv_r', label: 'Drive Shaft R', short: 'Drv R', unit: '°C', critGt: 65 },
          { key: 'ret_l', label: 'Return Shaft L', short: 'Ret L', unit: '°C', critGt: 65 },
          { key: 'ret_r', label: 'Return Shaft R', short: 'Ret R', unit: '°C', critGt: 65 },
        ]
      },
      {
        id: 'visual', title: 'การตรวจเช็ค (Coupling & โซ่ขับ)', type: 'check', cols: 3,
        fields: [
          { key: 'chk_coupling', label: 'Coupling', short: 'Cpl', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_chain_lub', label: 'โซ่ขับ - สารหล่อลื่น', short: 'โซ่หล่อลื่น', type: 'check', okLabel: 'ไม่แห้ง (/)', badLabel: 'แห้ง (x)' },
          { key: 'chk_chain_ten', label: 'โซ่ขับ - ความตึง', short: 'โซ่ตึง', type: 'check', okLabel: 'ตึง (/)', badLabel: 'หย่อน (x)' },
        ]
      }
    ],
    summaryGroups: [
      { title: 'Gear Box DE', keys: ['gb_de_h', 'gb_de_v', 'gb_de_a', 'gb_de_t'] },
      { title: 'Gear Box NDE', keys: ['gb_nde_h', 'gb_nde_v', 'gb_nde_a', 'gb_nde_t'] },
      { title: 'Oil', keys: ['oil_pct'] },
      { title: 'Motor DE', keys: ['m_h', 'm_v', 'm_a', 'm_t'] },
      { title: 'Shaft Temp', keys: ['drv_l', 'drv_r', 'ret_l', 'ret_r'] },
      { title: 'โซ่ขับ', keys: ['chk_chain_ten'] }
    ],
    trendVib: { keys: ['gb_de_a', 'gb_nde_a', 'm_v', 'm_a'], labels: ['GB DE A', 'GB NDE A', 'Motor V', 'Motor A'], warn: 4.5, crit: 7.1 },
    trendTemp: { keys: ['gb_de_t', 'm_t', 'drv_l', 'ret_l'], labels: ['GB DE °C', 'Motor °C', 'Drive L °C', 'Return L °C'], crit: 80 }
  },
  {
    id: 'fan',
    name: 'Fan System',
    thaiName: 'พัดลมหม้อไอน้ำ (Fan)',
    excelSheet: 'SumFan',
    icon: 'wind',
    groups: [
      {
        id: 'de', title: 'Fan Bearing DE', type: 'numeric', cols: 4,
        fields: [
          { key: 'de_h', label: 'H (mm/s)', short: 'DE H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'de_v', label: 'V (mm/s)', short: 'DE V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'de_a', label: 'A (mm/s)', short: 'DE A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'de_t', label: 'Temp (°C)', short: 'DE T', unit: '°C', critGt: 80 },
        ]
      },
      {
        id: 'nde', title: 'Fan Bearing NDE', type: 'numeric', cols: 4,
        fields: [
          { key: 'nde_h', label: 'H (mm/s)', short: 'NDE H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'nde_v', label: 'V (mm/s)', short: 'NDE V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'nde_a', label: 'A (mm/s)', short: 'NDE A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'nde_t', label: 'Temp (°C)', short: 'NDE T', unit: '°C', critGt: 80 },
        ]
      },
      {
        id: 'motor', title: 'Motor & สารหล่อลื่น (Lubricant)', type: 'mixed', cols: 4,
        fields: [
          { key: 'm_h', label: 'Motor H (mm/s)', short: 'M H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_v', label: 'Motor V (mm/s)', short: 'M V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_a', label: 'Motor A (mm/s)', short: 'M A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_t', label: 'Motor Temp (°C)', short: 'M T', unit: '°C', critGt: 80 },
          { key: 'lub_de', label: 'Lubricant DE (%)', short: 'Lub DE', unit: '%', warnLt: 50, critLt: 30 },
          { key: 'lub_nde', label: 'Lubricant NDE (%)', short: 'Lub NDE', unit: '%', warnLt: 50, critLt: 30 },
        ]
      },
      {
        id: 'idf31_op', title: 'ค่าการทำงาน IDF31 (Operating Parameters)', type: 'numeric', cols: 4,
        onlyMachines: ['fan__BL31__BL31_ID_Fan'],
        fields: [
          { key: 'damper_pct', label: '% Damper', short: '% Damper', unit: '%' },
          { key: 'rpm', label: 'รอบ (RPM)', short: 'รอบ (RPM)', unit: 'RPM' },
          { key: 'load_thr', label: 'Load (T/hr)', short: 'Load (T/hr)', unit: 'T/hr' },
          { key: 'furnace_press', label: 'Furnace Pressure (mmH2O)', short: 'Furnace Press', unit: 'mmH2O', allowNegative: true, placeholder: 'เช่น -5', hint: 'ใส่ค่าติดลบได้ เช่น -5' },
        ]
      }
    ],
    summaryGroups: [
      { title: 'Fan DE', keys: ['de_h', 'de_v', 'de_a', 'de_t'] },
      { title: 'Fan NDE', keys: ['nde_h', 'nde_v', 'nde_a', 'nde_t'] },
      { title: 'Motor', keys: ['m_h', 'm_v', 'm_a', 'm_t'] },
      { title: 'Lubricant %', keys: ['lub_de', 'lub_nde'] }
    ],
    trendVib: { keys: ['de_h', 'nde_h', 'm_v'], labels: ['DE H', 'NDE H', 'Motor V'], warn: 4.5, crit: 7.1 },
    trendTemp: { keys: ['de_t', 'nde_t', 'm_t'], labels: ['DE °C', 'NDE °C', 'Motor °C'], crit: 80 }
  },
  {
    id: 'bfp',
    name: 'Boiler Feed Pump',
    thaiName: 'ปั๊มน้ำป้อนหม้อไอน้ำ (BFP)',
    excelSheet: 'SumBFP',
    icon: 'droplets',
    groups: [
      {
        id: 'de', title: 'Pump Bearing DE', type: 'numeric', cols: 4,
        fields: [
          { key: 'de_h', label: 'H (mm/s)', short: 'DE H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'de_v', label: 'V (mm/s)', short: 'DE V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'de_a', label: 'A (mm/s)', short: 'DE A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'de_t', label: 'Temp (°C)', short: 'DE T', unit: '°C', critGt: 80 },
        ]
      },
      {
        id: 'nde', title: 'Pump Bearing NDE', type: 'numeric', cols: 4,
        fields: [
          { key: 'nde_h', label: 'H (mm/s)', short: 'NDE H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'nde_v', label: 'V (mm/s)', short: 'NDE V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'nde_a', label: 'A (mm/s)', short: 'NDE A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'nde_t', label: 'Temp (°C)', short: 'NDE T', unit: '°C', critGt: 80 },
        ]
      },
      {
        id: 'motor', title: 'Motor & สารหล่อลื่น (Lubricant)', type: 'mixed', cols: 4,
        fields: [
          { key: 'm_h', label: 'Motor H (mm/s)', short: 'M H', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_v', label: 'Motor V (mm/s)', short: 'M V', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_a', label: 'Motor A (mm/s)', short: 'M A', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'm_t', label: 'Motor Temp (°C)', short: 'M T', unit: '°C', critGt: 80 },
          { key: 'lub_de', label: 'Lubricant DE (%)', short: 'Lub DE', unit: '%', warnLt: 50, critLt: 30 },
          { key: 'lub_nde', label: 'Lubricant NDE (%)', short: 'Lub NDE', unit: '%', warnLt: 50, critLt: 30 },
        ]
      }
    ],
    summaryGroups: [
      { title: 'Pump DE', keys: ['de_h', 'de_v', 'de_a', 'de_t'] },
      { title: 'Pump NDE', keys: ['nde_h', 'nde_v', 'nde_a', 'nde_t'] },
      { title: 'Motor', keys: ['m_h', 'm_v', 'm_a', 'm_t'] },
      { title: 'Lubricant %', keys: ['lub_de', 'lub_nde'] }
    ],
    trendVib: { keys: ['de_h', 'nde_h', 'm_v', 'm_a'], labels: ['DE H', 'NDE H', 'Motor V', 'Motor A'], warn: 4.5, crit: 7.1 },
    trendTemp: { keys: ['de_t', 'nde_t', 'm_t'], labels: ['DE °C', 'NDE °C', 'Motor °C'], crit: 80 }
  },
  {
    id: 'bgfd',
    name: 'Bagasses Feeder',
    thaiName: 'ตัวป้อนชานอ้อย (BGFD)',
    excelSheet: 'SumBGFD',
    icon: 'boxes',
    groups: [
      {
        id: 'p1', title: 'จุดที่ 1 (เกณฑ์ Temp ≤ 65°C)', type: 'mixed', cols: 3,
        fields: [
          { key: 'p1_l', label: 'จุดที่ 1 L (°C)', short: 'P1 L', unit: '°C', critGt: 65 },
          { key: 'p1_r', label: 'จุดที่ 1 R (°C)', short: 'P1 R', unit: '°C', critGt: 65 },
          { key: 'p1_leak', label: 'จุดที่ 1 รั่วไหล', short: 'P1 รั่ว', type: 'check', okLabel: 'ไม่รั่ว (/)', badLabel: 'รั่ว (x)' },
        ]
      },
      {
        id: 'p2', title: 'จุดที่ 2 (เกณฑ์ Temp ≤ 65°C)', type: 'mixed', cols: 3,
        fields: [
          { key: 'p2_l', label: 'จุดที่ 2 L (°C)', short: 'P2 L', unit: '°C', critGt: 65 },
          { key: 'p2_r', label: 'จุดที่ 2 R (°C)', short: 'P2 R', unit: '°C', critGt: 65 },
          { key: 'p2_leak', label: 'จุดที่ 2 รั่วไหล', short: 'P2 รั่ว', type: 'check', okLabel: 'ไม่รั่ว (/)', badLabel: 'รั่ว (x)' },
        ]
      },
      {
        id: 'p3', title: 'จุดที่ 3 (เกณฑ์ Temp ≤ 65°C)', type: 'mixed', cols: 3,
        fields: [
          { key: 'p3_l', label: 'จุดที่ 3 L (°C)', short: 'P3 L', unit: '°C', critGt: 65 },
          { key: 'p3_r', label: 'จุดที่ 3 R (°C)', short: 'P3 R', unit: '°C', critGt: 65 },
          { key: 'p3_leak', label: 'จุดที่ 3 รั่วไหล', short: 'P3 รั่ว', type: 'check', okLabel: 'ไม่รั่ว (/)', badLabel: 'รั่ว (x)' },
        ]
      },
      {
        id: 'motor_chain', title: 'Motor & โซ่ส่งกำลัง', type: 'mixed', cols: 3,
        fields: [
          { key: 'm_feeder_t', label: 'Motor Feeder (°C)', short: 'M Feeder', unit: '°C', critGt: 80 },
          { key: 'm_kicker_t', label: 'Motor Kicker (°C)', short: 'M Kicker', unit: '°C', critGt: 80 },
          { key: 'chk_chain', label: 'โซ่ส่งกำลัง', short: 'โซ่', type: 'check', okLabel: 'ไม่หย่อน (/)', badLabel: 'หย่อน (x)' },
        ]
      }
    ],
    summaryGroups: [
      { title: 'จุดที่ 1', keys: ['p1_l', 'p1_r', 'p1_leak'] },
      { title: 'จุดที่ 2', keys: ['p2_l', 'p2_r', 'p2_leak'] },
      { title: 'จุดที่ 3', keys: ['p3_l', 'p3_r', 'p3_leak'] },
      { title: 'Motor & โซ่', keys: ['m_feeder_t', 'm_kicker_t', 'chk_chain'] }
    ],
    trendVib: null,
    trendTemp: { keys: ['p1_l', 'p2_l', 'p3_l', 'm_feeder_t'], labels: ['จุด 1 L °C', 'จุด 2 L °C', 'จุด 3 L °C', 'Motor Feeder °C'], crit: 65 }
  },
  {
    id: 'pump',
    name: 'Pump List',
    thaiName: 'ปั๊มน้ำระบบต่างๆ (Pump)',
    excelSheet: 'SumPump',
    icon: 'gauge',
    groups: [
      {
        id: 'visual', title: 'การตรวจเช็คภายนอก', type: 'check', cols: 3,
        fields: [
          { key: 'chk_drive', label: 'ชุดส่งกำลัง', short: 'ส่งกำลัง', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_guard', label: 'การ์ดครอบ', short: 'การ์ด', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_seal', label: 'ชุดกันรั่วคอเพลา', short: 'ซีลเพลา', type: 'check', okLabel: 'ไม่รั่ว (/)', badLabel: 'รั่ว (x)' },
        ]
      },
      {
        id: 'temp_press', title: 'อุณหภูมิ Housing Bearing (≤ 65°C) & แรงดัน', type: 'numeric', cols: 3,
        fields: [
          { key: 't_nde', label: 'Temp NDE (ใบพัด °C)', short: 'T NDE', unit: '°C', critGt: 65 },
          { key: 't_de', label: 'Temp DE (ยอย °C)', short: 'T DE', unit: '°C', critGt: 65 },
          { key: 'pressure', label: 'แรงดันทางส่ง (bar)', short: 'Bar', unit: 'bar' },
        ]
      },
      {
        id: 'vib', title: 'Vibration (mm/s, ค่าเริ่มผิดปกติ > 4.5 / เกินเกณฑ์ > 7.1)', type: 'numeric', cols: 4,
        fields: [
          { key: 'v_nde_v', label: 'NDE Vertical (ต)', short: 'NDE ต', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'v_nde_h', label: 'NDE Horizontal (น)', short: 'NDE น', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'v_de_v', label: 'DE Vertical (ต)', short: 'DE ต', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
          { key: 'v_de_h', label: 'DE Horizontal (น)', short: 'DE น', unit: 'mm/s', warnGt: 4.5, critGt: 7.1 },
        ]
      }
    ],
    summaryGroups: [
      { title: 'Visual', keys: ['chk_drive', 'chk_guard', 'chk_seal'] },
      { title: 'Temp (°C)', keys: ['t_nde', 't_de'] },
      { title: 'Vibration (mm/s)', keys: ['v_nde_v', 'v_nde_h', 'v_de_v', 'v_de_h'] },
      { title: 'Press', keys: ['pressure'] }
    ],
    trendVib: { keys: ['v_nde_v', 'v_nde_h', 'v_de_v', 'v_de_h'], labels: ['NDE ต', 'NDE น', 'DE ต', 'DE น'], warn: 4.5, crit: 7.1 },
    trendTemp: { keys: ['t_nde', 't_de'], labels: ['Temp NDE °C', 'Temp DE °C'], crit: 65 }
  },
  {
    id: 'cooling',
    name: 'Cooling Tower',
    thaiName: 'หอหล่อเย็น (Cooling Tower)',
    excelSheet: 'SumCoolingTower',
    icon: 'fan',
    groups: [
      {
        id: 'motor_meas', title: 'Motor Temp (≤ 65°C) & Vibration (≤ 2.5 mm/s)', type: 'numeric', cols: 3,
        fields: [
          { key: 'm_de_t', label: 'Temp Motor DE (°C)', short: 'M DE °C', unit: '°C', critGt: 65 },
          { key: 'm_nde_t', label: 'Temp Motor NDE (°C)', short: 'M NDE °C', unit: '°C', critGt: 65 },
          { key: 'pond_t', label: 'Temp น้ำในบ่อ (°C, ≤35)', short: 'น้ำบ่อ °C', unit: '°C', critGt: 35 },
          { key: 'm_v', label: 'Vib Motor V (mm/s)', short: 'Vib V', unit: 'mm/s', critGt: 2.5 },
          { key: 'm_h', label: 'Vib Motor H (mm/s)', short: 'Vib H', unit: 'mm/s', critGt: 2.5 },
          { key: 'm_a', label: 'Vib Motor A (mm/s)', short: 'Vib A', unit: 'mm/s', critGt: 2.5 },
        ]
      },
      {
        id: 'visual', title: 'การตรวจเช็คโครงสร้างและระบบน้ำ', type: 'check', cols: 2,
        fields: [
          { key: 'chk_hood', label: 'Hood Casing', short: 'Hood', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_bolt', label: 'Bolt & Nut Motor', short: 'Bolt', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_cpl', label: 'Coupling', short: 'Cpl', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_water', label: 'การกระจายตัวของน้ำ', short: 'กระจายน้ำ', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
        ]
      }
    ],
    summaryGroups: [
      { title: 'Temp (°C)', keys: ['m_de_t', 'm_nde_t', 'pond_t'] },
      { title: 'Vib Motor (≤2.5)', keys: ['m_v', 'm_h', 'm_a'] },
      { title: 'Visual', keys: ['chk_hood', 'chk_bolt', 'chk_cpl', 'chk_water'] }
    ],
    trendVib: { keys: ['m_v', 'm_h', 'm_a'], labels: ['Vib V', 'Vib H', 'Vib A'], warn: 2.5, crit: 2.5 },
    trendTemp: { keys: ['m_de_t', 'm_nde_t', 'pond_t'], labels: ['Motor DE °C', 'Motor NDE °C', 'น้ำบ่อ °C'], crit: 65 }
  },
  {
    id: 'stoker',
    name: 'Travelling Grate Stoker',
    thaiName: 'ตะกรับเคลื่อนที่ (Stoker)',
    excelSheet: 'SumStoker',
    icon: 'cog',
    groups: [
      {
        id: 'gear', title: 'Planetary Gear', type: 'mixed', cols: 3,
        fields: [
          { key: 'gear_oil', label: '% น้ำมันเกียร์ (>50%)', short: 'Oil%', unit: '%', warnLt: 50, critLt: 30 },
          { key: 'gear_t', label: 'Temp Gear (°C, ≤65)', short: 'Gear °C', unit: '°C', critGt: 65 },
          { key: 'gear_leak', label: 'การรั่วซึม Gear', short: 'รั่วซึม', type: 'check', okLabel: 'ไม่รั่ว (/)', badLabel: 'รั่ว (x)' },
        ]
      },
      {
        id: 'visual', title: 'การตรวจเช็คอุปกรณ์ประกอบ', type: 'check', cols: 3,
        fields: [
          { key: 'chk_cpl', label: 'Coupling', short: 'Cpl', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_belt', label: 'สายพาน', short: 'สายพาน', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_grease', label: 'ท่อจารบี / น้ำมัน', short: 'ท่อจารบี', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_cool', label: 'ท่อน้ำ Cooling', short: 'ท่อน้ำ', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_sbolt', label: 'Safety Bolt', short: 'S-Bolt', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_tbar', label: 'T-Bar', short: 'T-Bar', type: 'check', okLabel: 'ไม่คด (/)', badLabel: 'คด (x)' },
        ]
      }
    ],
    summaryGroups: [
      { title: 'Planetary Gear', keys: ['gear_leak', 'gear_oil', 'gear_t'] },
      { title: 'Visual Check', keys: ['chk_cpl', 'chk_belt', 'chk_grease', 'chk_cool', 'chk_sbolt', 'chk_tbar'] }
    ],
    trendVib: null,
    trendTemp: { keys: ['gear_t'], labels: ['Gear Temp °C'], crit: 65 }
  },
  {
    id: 'aircomp',
    name: 'Air Compressor & Dryer',
    thaiName: 'ปั๊มลมและเครื่องทำลมแห้ง (Air)',
    excelSheet: 'SumAirComp',
    icon: 'cpu',
    groups: [
      {
        id: 'meas', title: 'ค่าความดัน อุณหภูมิ และระดับน้ำมัน', type: 'numeric', cols: 5,
        fields: [
          { key: 'oil_pct', label: 'ระดับน้ำมัน (%)', short: 'Oil%', unit: '%', warnLt: 50, critLt: 30 },
          { key: 'p1', label: 'ความดัน P1 (bar)', short: 'P1', unit: 'bar' },
          { key: 'p2', label: 'ความดัน P2 (bar)', short: 'P2', unit: 'bar' },
          { key: 't1', label: 'อุณหภูมิ T1 (°C)', short: 'T1 °C', unit: '°C', critGt: 90 },
          { key: 't2', label: 'อุณหภูมิ T2 (°C)', short: 'T2 °C', unit: '°C', critGt: 90 },
        ]
      },
      {
        id: 'visual', title: 'การตรวจเช็คสภาพ', type: 'check', cols: 3,
        fields: [
          { key: 'chk_filter', label: 'เป่ากรองอากาศ', short: 'กรองอากาศ', type: 'check', okLabel: 'ปกติ (/)', badLabel: 'ผิดปกติ (x)' },
          { key: 'chk_airleak', label: 'ลมรั่ว', short: 'ลมรั่ว', type: 'check', okLabel: 'ไม่รั่ว (/)', badLabel: 'รั่ว (x)' },
          { key: 'chk_oilleak', label: 'น้ำมันรั่ว', short: 'น้ำมันรั่ว', type: 'check', okLabel: 'ไม่รั่ว (/)', badLabel: 'รั่ว (x)' },
        ]
      }
    ],
    summaryGroups: [
      { title: 'Oil & Press', keys: ['oil_pct', 'p1', 'p2'] },
      { title: 'Temp (°C)', keys: ['t1', 't2'] },
      { title: 'Visual', keys: ['chk_filter', 'chk_airleak', 'chk_oilleak'] }
    ],
    trendVib: null,
    trendTemp: { keys: ['t1', 't2'], labels: ['Temp T1 °C', 'Temp T2 °C'], crit: 90 }
  }
];
