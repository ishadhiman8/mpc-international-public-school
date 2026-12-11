/**
 * Helper utility to dynamically compute the academic session years.
 * Ensures the session year automatically increments every year without hardcoding.
 */
export const getAcademicSession = (date = new Date()) => {
  const currentYear = date.getFullYear();
  const nextYear = currentYear + 1;
  const nextYearShort = nextYear.toString().slice(-2);

  return {
    startYear: currentYear,
    endYear: nextYear,
    endYearShort: nextYearShort,
    sessionString: `${currentYear}-${nextYearShort}`, 
    fullSessionString: `${currentYear}-${nextYear}`   
  };
};
