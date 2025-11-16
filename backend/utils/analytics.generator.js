export async function generateLast12MonthsData(model) { //recieves user model
  const last12Months = []; // will hold MonthData objects
  const currentDate = new Date();

  // Loop for the last 12 months
  for (let i = 11; i >= 0; i--) {
    const endDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate() - i * 28 //*28 means days and i means months
    );
    const startDate = new Date(
      endDate.getFullYear(),
      endDate.getMonth(),
      endDate.getDate() - 28 //28 days before end date
    );

    const monthYear = endDate.toLocaleString('default', { //startDate-EndDate ka data ka month
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    // Count documents in the given date range
    const count = await model.countDocuments({
      createdAt: {
        $gte: startDate,
        $lt: endDate,
      },
    });

    last12Months.push({ month: monthYear, count }); //last 12 months data
  }

  return { last12Months };
}
