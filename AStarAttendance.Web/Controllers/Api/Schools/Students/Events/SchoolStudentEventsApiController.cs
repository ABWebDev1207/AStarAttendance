using AStarAttendance.Domain.Entities.Student;
using AStarAttendance.Domain.Entities.Student.StudentEvent;
using AStarAttendance.Domain.Services.Students;
using AStarAttendance.Web.Models.Api;
using AStarAttendance.Web.Models.Api.Schools.Students.Events;
using Microsoft.AspNetCore.Mvc;

namespace AStarAttendance.Web.Controllers.Api.Schools.Students.Events
{
    [Route("api/schools/{schoolId:int}/students/{studentId:int}/events")]
    public class SchoolStudentEventsApiController(IStudentEventService studentEventService) : BaseAPIController
    {
        [HttpGet]
        public async Task<ActionResult<ApiResponse<StudentEventModel[]>>> Get([FromRoute] StudentIdentifier student)
        {
            var events = await studentEventService.Get(new StudentEventQuery(student));

            return ApiResponse<StudentEventModel[]>.Success(
                [.. events.Select(StudentEventModel.FromDomain)]
            );
        }

        [HttpPatch("{eventId:int}")]
        public async Task<ActionResult<ApiResponse<StudentEventModel>>> Patch(
            [FromRoute] StudentIdentifier student,
            [FromRoute] int eventId,
            [FromBody] StudentEventPatchModel patchModel)
        {
            var editedEvent = await studentEventService.Edit(
                student.SchoolId,
                student.StudentId,
                eventId,
                patchModel.Comment ?? string.Empty);

            return ApiResponse<StudentEventModel>.Success(
                StudentEventModel.FromDomain(editedEvent)
            );
        }

        [HttpDelete("{eventId:int}")]
        public async Task<ActionResult<ApiResponse<StudentEventModel>>> Delete(
            [FromRoute] StudentIdentifier student,
            [FromRoute] int eventId)
        {
            var deletedEvent = await studentEventService.Delete(
                student.SchoolId,
                student.StudentId,
                eventId);

            return ApiResponse<StudentEventModel>.Success(
                StudentEventModel.FromDomain(deletedEvent)
            );
        }
    }
}
