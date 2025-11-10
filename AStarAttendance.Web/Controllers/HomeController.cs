using AStarAttendance.Domain.Entities.Student;
using AStarAttendance.Web.Models.Students;
using Microsoft.AspNetCore.Mvc;

namespace AStarAttendance.Web.Controllers
{
    public class HomeController() : BaseController
    {
        public IActionResult Index()
        {
            var student = new Student()
            {
                StudentIdentifier = new StudentIdentifier(1, 1),
                Forename = "Test",
                Surname = "Student",
                RegistrationGroup = "11AS",
            };

            return View(new StudentFileViewModel
            {
                Student = student,
            });
        }
    }
}