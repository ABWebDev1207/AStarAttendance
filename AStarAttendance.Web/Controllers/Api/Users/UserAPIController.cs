using AStarAttendance.Web.Models.Api;
using AStarAttendance.Web.Models.Api.Users;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AStarAttendance.Web.Controllers.Api.Users
{
    [Route("api/users")]
    public class UserAPIController() : BaseAPIController
    {
        private List<KeyValuePair<string, string>> _claims =
        [
            new KeyValuePair<string, string>("StudentRead", "true"),
            new KeyValuePair<string, string>("StudentReadDeletedEvents", "true"),
            new KeyValuePair<string, string>("StudentUpdateEvents", "true"),
            new KeyValuePair<string, string>("StudentDeleteEvents", "true"),
        ];

        [HttpGet("current")]
        public ActionResult<ApiResponse<UserClaimsModel>> GetCurrent()
        {
            var userModel = new UserClaimsModel(1, "Test User", _claims);

            return ApiResponse<UserClaimsModel>
                .Success(userModel);
        }
    }
}
