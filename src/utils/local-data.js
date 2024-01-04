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

// const assessmentAspect = {
//   assessment_aspect_1: {},
//   assessment_aspect_2: {},
//   assessment_aspect_3: {},
//   assessment_aspect_4: {},
// }

function getAssessmentAspect() {
  return assessmentAspects;
}

function toggleAssessmentAspect({ value, aspectId, idStudent }) {
  if (aspectId == 'aspek_penilaian_1') {
    // assessmentAspects.aspek_penilaian_1 = value
    if (idStudent == "mahasiswa_1") {
      assessmentAspects.aspek_penilaian_1.mahasiswa_1 = value
    }
  } else if (aspectId == 'aspek_penilaian_2') {
    assessmentAspects.aspek_penilaian_2 = value
  } else if (aspectId == 'aspek_penilaian_3') {
    assessmentAspects.aspek_penilaian_3 = value
  } else {
    assessmentAspects.aspek_penilaian_4 = value
  }
  console.log(assessmentAspects)
  // return assessmentAspects;
}

function saveAssessmentAspect({ value, aspectId, idStudent }) {
  if (aspectId == 'aspek_penilaian_1') {
    assessmentAspects.aspek_penilaian_1 = value
  } else if (aspectId == 'aspek_penilaian_2') {
    assessmentAspects.aspek_penilaian_2 = value
  } else if (aspectId == 'aspek_penilaian_3') {
    assessmentAspects.aspek_penilaian_3 = value
  } else {
    assessmentAspects.aspek_penilaian_4 = value
  }
  console.log(assessmentAspects)
  return assessmentAspects;
}

function checkIdMahasiswa(assessmentAspects, idMhs){
  switch (idMhs) {
    case "mahasiswa_1":
      assessmentAspects.aspectId.idMhs
      break;
  
    default:
      break;
  }
  return
}

export {
  getAssessmentAspect,
  toggleAssessmentAspect,
  saveAssessmentAspect,
};
