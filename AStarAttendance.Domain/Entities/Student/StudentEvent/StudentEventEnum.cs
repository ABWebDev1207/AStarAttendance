using System.ComponentModel.DataAnnotations;

namespace AStarAttendance.Domain.Entities.Student
{
    public enum StudentEventEnum
    {
        [Display(Name = "Unknown")]
        Unknown = 0,
        [Display(Name = "Stage One Suggested")]
        SuggestedMoveToStageOne = 1,
        [Display(Name = "Stage Two Suggested")]
        SuggestedMoveToStageTwo = 2,
        [Display(Name = "Stage Three Suggested")]
        SuggestedMoveToStageThree = 3,
        [Display(Name = "Stage Four Suggested")]
        SuggestedMoveToStageFour = 4,
        [Display(Name = "Stage One Action Taken")]
        MovedToStageOne = 5,
        [Display(Name = "Stage Two Action Taken")]
        MovedToStageTwo = 6,
        [Display(Name = "Stage Three Action Taken")]
        MovedToStageThree = 7,
        [Display(Name = "Stage Four Action Taken")]
        MovedToStageFour = 8,
        [Display(Name = "Student Omission")]
        StudentOmission = 9,
        [Display(Name = "Student Note Attached")]
        StudentNote = 10,
        [Display(Name = "Home Visit Suggested")]
        HomeVisit = 11,
        [Display(Name = "Welfare Visit Suggested")]
        WelfareVisit = 12,
        [Display(Name = "Comment Without Action")]
        DeclinedMoveToStageSuggestion = 13,
        [Display(Name = "Visit Assigned")]
        VisitAssigned = 14,
        [Display(Name = "Visit Outcome Recorded")]
        VisitOutcomeRecorded = 15,
        [Display(Name = "Comment on Welfare Visit")]
        WelfareVisitComments = 16,
        [Display(Name = "Comment on Home Visit")]
        HomeVisitComments = 17,
        [Display(Name = "Home Visit Requested")]
        HomeVisitManuallyRequested = 18,
        [Display(Name = "Reset to Stage Zero")]
        MovedToStageZero = 19,
        [Display(Name = "Visit Outcome Recorded - No Reply")]
        VisitOutcomeRecordedNoReply = 20,
        [Display(Name = "Visit Outcome Recorded - Complete with Notes")]
        VisitOutcomeRecordedCompleteWithNotes = 21,
        [Display(Name = "Visit Outcome Recorded - Complete with Urgent Information")]
        VisitOutcomeRecordedWithUrgentInfo = 22,
        [Display(Name = "Visit Outcome Recorded - Complete with No Contact")]
        VisitOutcomeRecordedFailedContact = 23,
        [Display(Name = "MIS Comment AM")]
        MISCommentAM = 24,
        [Display(Name = "MIS Comment PM")]
        MISCommentPM = 25,
        [Display(Name = "Visit Unassigned")]
        VisitUnassigned = 26,
        [Display(Name = "Bulk Reset to Stage Zero")]
        BulkResetStageZero = 27,
        [Display(Name = "Bulk Reset to Stage One")]
        BulkResetStageOne = 28,
        [Display(Name = "Bulk Reset to Stage Two")]
        BulkResetStageTwo = 29,
        [Display(Name = "Bulk Comment")]
        BulkComment = 30,
        [Display(Name = "Digital Letter Accessed")]
        DigitalLetterAccessed = 31,
		[Display(Name = "10 Unauthorised Absences in 10 Weeks - Do Not Action")]
		TenInTenDoNotAction = 32,
		[Display(Name = "10 Unauthorised Absences in 10 Weeks - Warning")]
		TenInTenWarning = 33,
		[Display(Name = "10 Unauthorised Absences in 10 Weeks - Actioned")]
		TenInTenActioned = 34,
		[Display(Name = "Letter Issued")]
        IssuedLetter = 35,
        [Display(Name = "Home Visit Upgraded")]
        HomeVisitUpgraded = 36,
    }
}
