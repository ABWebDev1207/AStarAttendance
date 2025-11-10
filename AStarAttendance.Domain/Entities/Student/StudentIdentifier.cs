using Newtonsoft.Json;

namespace AStarAttendance.Domain.Entities.Student
{
    public record class StudentIdentifier(int StudentId, int SchoolId)
    {
        [JsonProperty("studentId")]
        public int StudentId { get; set; } = StudentId;
        [JsonProperty("schoolId")]
        public int SchoolId { get; set; } = SchoolId;
    };
}
