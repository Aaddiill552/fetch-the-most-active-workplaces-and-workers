async function runTopWorkers() {
  const [wRes, shiftsRes] = await Promise.all([
    fetch('http://localhost:3000/workers'),
    fetch('http://localhost:3000/shifts')
  ]);

  const wData = await wRes.json();
  const shiftsData = await shiftsRes.json();

  const workers = wData.data ?? wData;
  const shifts = shiftsData.data ?? shiftsData;

  const active = workers.filter((w: any) => w.status === 0);

  const result = active
    .map((w: any) => ({
      name: w.name,
      shifts: shifts.filter((s: any) => s.workerId === w.id && !s.cancelledAt).length
    }))
    .sort((a: any, b: any) => b.shifts - a.shifts)
    .slice(0, 3);

  console.log(JSON.stringify(result));
}

runTopWorkers();