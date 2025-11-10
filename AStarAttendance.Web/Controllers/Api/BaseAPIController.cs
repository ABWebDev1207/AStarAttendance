using Microsoft.AspNetCore.Mvc;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace AStarAttendance.Web.Controllers.Api
{
    public class BaseAPIController : ControllerBase
    {
        public static IActionResult JsonResult<T>(T data)
        {
            var serializerOptions = new JsonSerializerOptions(JsonSerializerDefaults.Web);
            serializerOptions.Converters.Add(new JsonStringEnumConverter());

            return new OkObjectResult(JsonSerializer.Serialize(data, serializerOptions));
        }
    }
}
