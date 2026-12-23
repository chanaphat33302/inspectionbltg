// Machine master list. ID format matches the original app: systemId__zone__name (spaces -> _)
// QR code URL for a machine:  <site>/index.html?m=<URL-encoded id>
const MACHINES = (() => {
  const list = [];
  const add = (systemId, zone, name) => {
    list.push({ id: `${systemId}__${zone}__${name}`.replace(/\s+/g, '_'), systemId, zone, name });
  };

  // 1. Belt Conveyor
  ['BC-03', 'BC-05', 'BC-06', 'BC-07', 'BC-09/0', 'BC-09/1', 'BC-10', 'BC-11/0',
    'BC-12/3', 'BC-12/4', 'BC-13', 'BC-14', 'BC-15/0', 'BC-15/1', 'BC-15/2', 'BC-15/3', 'BC-15/4',
    'BC-16', 'BC-17', 'BC-18', 'BC-19', 'BC-24', 'BC-25', 'หน้าเตา BL21',
    'A-1', 'A-2', 'A-3', 'A-4', 'A-5'
  ].forEach(n => add('belt', n.startsWith('A-') ? 'Ash Line' : (n.includes('BL21') ? 'BL21' : 'Main Line'), n));

  // 2. Slat Conveyor
  ['SC-01', 'SC-02', 'SC-04', 'SC-08', 'SC-11/1', 'SC-12/0', 'หน้าเตา BL11', 'หน้าเตา BL12',
    'หน้าเตา BL31', 'หน้าเตา BL32', 'หน้าเตา BL33'
  ].forEach(n => add('slat', n.includes('หน้าเตา') ? n.replace('หน้าเตา ', '') : 'Main Slat', n));

  // 3. Fan
  [['BL11', 'SA Fan'], ['BL11', 'SPD Fan'], ['BL11', 'FD Fan No.1'], ['BL11', 'FD Fan No.2'], ['BL11', 'ID Fan'],
  ['BL12', 'SA Fan'], ['BL12', 'SPD Fan'], ['BL12', 'FD Fan No.1'], ['BL12', 'FD Fan No.2'], ['BL12', 'ID Fan'],
  ['BL21', 'SA Fan'], ['BL21', 'FD Fan'], ['BL21', 'ID Fan'],
  ['BL31', 'SA Fan'], ['BL31', 'SPD Fan'], ['BL31', 'FD Fan No.1'], ['BL31', 'FD Fan No.2'], ['BL31', 'ID Fan'],
  ['BL32', 'SA Fan'], ['BL32', 'SPD Fan'], ['BL32', 'FD Fan No.1'], ['BL32', 'ID Fan'],
  ['BL33', 'SA Fan'], ['BL33', 'SPD Fan'], ['BL33', 'FD Fan No.1'], ['BL33', 'ID Fan']
  ].forEach(([z, n]) => add('fan', z, `${z} ${n}`));

  // 4. Boiler Feed Pump
  [['20Bar', 5], ['30Bar', 5], ['40BarBL11', 2], ['40BarBL12', 2], ['70Bar', 3]].forEach(([z, c]) => {
    for (let i = 1; i <= c; i++) add('bfp', z, `${z} BFPNo.${i}`);
  });

  // 5. Bagasse Feeder
  [['BL11', 6], ['BL12', 6], ['BL21', 4], ['BL31', 8], ['BL32', 4], ['BL33', 4]].forEach(([z, c]) => {
    for (let i = 1; i <= c; i++) add('bgfd', z, `${z} BGF_No.${i}`);
  });

  // 6. Pump list
  [['LiftPump', 'Deaerator lift pump 20-30k No.1'], ['LiftPump', 'Deaerator lift pump 20-30k No.2'],
  ['LiftPump', 'Deaerator lift pump 40k No.1'], ['LiftPump', 'Deaerator lift pump 40k No.2'], ['LiftPump', 'Deaerator lift pump 40k No.3'],
  ['LiftPump', 'ปั๊มน้ำขี้เถ้า wet scrubber No.1 (BL11)'], ['LiftPump', 'ปั๊มน้ำขี้เถ้า wet scrubber No.2 (BL11)'],
  ['LiftPump', 'ปั๊มน้ำขี้เถ้า wet scrubber No.1 (BL12)'], ['LiftPump', 'ปั๊มน้ำขี้เถ้า wet scrubber No.2 (BL12)'],
  ['AshPump', 'ปั๊มน้ำขี้เถ้า No.1'], ['AshPump', 'ปั๊มน้ำขี้เถ้า No.2'], ['AshPump', 'ปั๊มน้ำขี้เถ้า No.3'],
  ['AshPump', 'ปั๊มน้ำขี้เถ้าขึ้นถังสูง No.6'],
  ['Ashบ่อเก่า', 'ปั๊มจุ่มบ่อ Sump No.1'], ['Ashบ่อเก่า', 'ปั๊มจุ่มบ่อ Sump No.2'], ['Ashบ่อเก่า', 'ปั๊มจุ่มบ่อ Sump No.3'],
  ['Ashบ่อเล็ก', 'ปั๊มจุ่มบ่อ Sump No.1'], ['Ashบ่อเล็ก', 'ปั๊มจุ่มบ่อ Sump No.2'],
  ['Ashบ่อใหม่', 'ปั๊มจุ่มบ่อ Sump No.1'], ['Ashบ่อใหม่', 'ปั๊มจุ่มบ่อ Sump No.2'], ['Ashบ่อใหม่', 'ปั๊มจุ่มบ่อ Sump No.4'],
  ['WaterPlant', 'ปั๊มน้ำร้อน Impure No.1'], ['WaterPlant', 'ปั๊มน้ำเข้าถังทราย No.1'],
  ['WaterPlant', 'ปั๊มน้ำ RO Water Supply No.1'], ['WaterPlant', 'ปั๊มน้ำ RO Water Supply No.2'],
  ['WaterPlant', 'ปั๊มน้ำ Demin No.1'], ['WaterPlant', 'ปั๊มน้ำ Demin No.2'],
  ['WaterPlant', 'ปั๊มดับเพลิงมอเตอร์ไฟฟ้า ระบบน้ำ'],
  ['Cooling Block1,3', 'ปั๊มน้ำ Cooling TG No.1'], ['Cooling Block1,3', 'ปั๊มน้ำ Cooling TG No.2'],
  ['Cooling Block1,3', 'ปั๊มน้ำ Cooling TG No.3'], ['Cooling Block1,3', 'ปั๊มน้ำ Cooling TG No.4'],
  ['Cooling Block1,3', 'ปั๊มน้ำ Cooling TG No.5'], ['Cooling Block1,3', 'ปั๊มน้ำ Cooling IDF Block 1,3'],
  ['Block2', 'Main Cooling Pump No.1'], ['Block2', 'Main Cooling Pump No.2'], ['Block2', 'Main Cooling Pump No.3'],
  ['Block2', 'Auxilary Pump No.1'], ['Block2', 'Steam transformer No.2'],
  ['Block2', 'Condensate ใต้ TG block2 No.2'], ['Block2', 'Slurry Pumps No.1'], ['Block2', 'Sluicing Pumps No.1'],
  ['Pump Zoneนอก', 'ปั๊มบ่อ P9 No.1'], ['Pump Zoneนอก', 'ปั๊มบ่อ P9 No.2'], ['Pump Zoneนอก', 'ปั๊มบ่อ P9 No.3'],
  ['Pump Zoneนอก', 'ปั๊มน้ำบ่อ S สิง No.1'], ['Pump Zoneนอก', 'ปั๊มดับเพลิงลานใบอ้อย'], ['Pump Zoneนอก', 'ปั๊มน้ำรอบกองชานอ้อย No.1']
  ].forEach(([z, n]) => add('pump', z, n));

  // 7. Cooling Tower
  [['Block 2', 'Cooling Tower No.1'], ['Block 2', 'Cooling Tower No.2'], ['Block 2', 'Cooling Tower No.3'],
  ['Block1,3', 'Cooling Tower TG 10MW']].forEach(([z, n]) => add('cooling', z, n));

  // 8. Stoker
  [['Block 1', 'BL11 Stoker L'], ['Block 1', 'BL11 Stoker R'], ['Block 1', 'BL12 Stoker L'], ['Block 1', 'BL12 Stoker R'],
  ['Block 2', 'BL21 Stoker L'], ['Block 2', 'BL21 Stoker R'], ['Block 3', 'BL31 Stoker L'], ['Block 3', 'BL31 Stoker R']
  ].forEach(([z, n]) => add('stoker', z, n));

  // 9. Air Compressor & Dryer
  ['Sullair No.1', 'Sullair No.2', 'Sullair No.3', 'Sullair No.4', 'Sullair Block3', 'Air Dryer No.1', 'Air Dryer No.2']
    .forEach(n => add('aircomp', 'Air Plant', n));

  return list;
})();

// Aliases so older QR stickers and historical Sheet rows still map to renamed machines
const LEGACY_MACHINE_IDS = {
  'pump__Cooling_Block1,3__ปั๊มน้ำ_Cooling_TG_No.4_24MW': 'pump__Cooling_Block1,3__ปั๊มน้ำ_Cooling_TG_No.4'
};
