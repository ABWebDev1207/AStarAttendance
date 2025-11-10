namespace AStarAttendance.Domain.Entities.Student.StudentEvent
{
    /// <summary>
    /// Allows querying student events. Requires you to scope your query to a School, Student, or specific Event.<br/>
    /// Optional filters will limit events returned from the database.
    /// </summary>
    public record class StudentEventQuery
    {
        public StudentEventQuery(int schoolId)
        {
            SchoolId = schoolId;
        }

        public StudentEventQuery(StudentIdentifier studentId)
        {
            StudentId = studentId;
        }

        public StudentEventQuery(StudentEventIdentity eventId)
        {
            EventId = eventId;
        }

        public int? SchoolId { get; }
        public StudentIdentifier? StudentId { get; }
        public StudentEventIdentity? EventId { get; }

        public StudentEventEnum[]? IncludedEventTypes { get; set; }
        public StudentEventEnum[]? ExcludedEventTypes { get; set; }
        public DateTime? FromDateInclusive { get; set; }
        public DateTime? ToDateInclusive { get; set; }
        public bool? HasDocument { get; set; }
        public StudentEventStatus[]? ExcludedStatuses { get; set; }
    }
}
