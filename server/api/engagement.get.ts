import {
  scope,
  methodology,
  classification,
  assessmentDetails,
  targetSummary,
  execSummary,
  topofmyskills,
  limitations,
  objectives
} from '~~/data/engagement'

export default defineEventHandler(() => {
  return {
    status: 'success',
    code: 'OK',
    data: {
      scope,
      methodology,
      classification,
      assessmentDetails,
      targetSummary,
      execSummary,
      topofmyskills,
      limitations,
      objectives
    }
  }
})