async function runTopWorkplaces() {
  const [wpRes, shiftsRes] = await Promise.all([
    fetch('http://localhost:3000/workplaces'),
    fetch('http://localhost:3000/shifts')
  ]);

  const wpData = await wpRes.json();
  const shiftsData = await shiftsRes.json();

  const workplaces = wpData.data ?? wpData;
  const shifts = shiftsData.data ?? shiftsData;

  const active = workplaces.filter((w: any) => w.status === 0);

  const result = active
    .map((w: any) => ({
      name: w.name,
      shifts: shifts.filter((s: any) => s.workplaceId === w.id && !s.cancelledAt).length
    }))
    .sort((a: any, b: any) => b.shifts - a.shifts)
    .slice(0, 3);

  console.log(JSON.stringify(result));
}

runTopWorkplaces();