const assessmentAspects = {
  aspek_penilaian_1: {
    mahasiswa_1: 1,
    mahasiswa_2: 1,
    mahasiswa_3: 1,
    mahasiswa_4: 1,
    mahasiswa_5: 1,
    mahasiswa_6: 1,
    mahasiswa_7: 1,
    mahasiswa_8: 1,
    mahasiswa_9: 1,
    mahasiswa_10: 1,
  },
  aspek_penilaian_2: {
    mahasiswa_1: 1,
    mahasiswa_2: 1,
    mahasiswa_3: 1,
    mahasiswa_4: 1,
    mahasiswa_5: 1,
    mahasiswa_6: 1,
    mahasiswa_7: 1,
    mahasiswa_8: 1,
    mahasiswa_9: 1,
    mahasiswa_10: 1,
  },
  aspek_penilaian_3: {
    mahasiswa_1: 1,
    mahasiswa_2: 1,
    mahasiswa_3: 1,
    mahasiswa_4: 1,
    mahasiswa_5: 1,
    mahasiswa_6: 1,
    mahasiswa_7: 1,
    mahasiswa_8: 1,
    mahasiswa_9: 1,
    mahasiswa_10: 1,
  },
  aspek_penilaian_4: {
    mahasiswa_1: 1,
    mahasiswa_2: 1,
    mahasiswa_3: 1,
    mahasiswa_4: 1,
    mahasiswa_5: 1,
    mahasiswa_6: 1,
    mahasiswa_7: 1,
    mahasiswa_8: 1,
    mahasiswa_9: 1,
    mahasiswa_10: 1,
  },
}

function getAssessmentAspect() {
  return assessmentAspects;
}

function toggleAssessmentAspect({ value, aspectId, idStudent }) {
  if (aspectId) {
    switch (idStudent) {
      case idStudent:
        assessmentAspects[aspectId][idStudent] = value
        break;
      default:
        break;
    }
  }
  return assessmentAspects;
}

function saveAssessmentAspect() {
  const date = new Date();
  const currentDate = date.getDay() + "-" + (date.getMonth()+1) + "-" +  date.getFullYear()

  const data = JSON.stringify(assessmentAspects);
  const blob = new Blob([data], {type: "text/plain"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = `penilaian mahasiswa-${currentDate}.json`;
  link.href = url;
  link.click();

  return assessmentAspects;
}

export {
  getAssessmentAspect,
  toggleAssessmentAspect,
  saveAssessmentAspect,
};
