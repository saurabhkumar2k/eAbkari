using backend.Application.Interfaces.ApplicationFlow;
using backend.Core.DTOs;
using Microsoft.AspNetCore.Mvc;


namespace backend.API.ApplicationFlow.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ApplicationFlowController : ControllerBase
    {
        private readonly IApplicationFlowService _applicationFlowService;


        public ApplicationFlowController(IApplicationFlowService applicationFlowService)
        {
            _applicationFlowService = applicationFlowService;

        }

        [HttpPost("AccessPermissionHistory")]
        public async Task<IActionResult> CreateAccessPermissionHistory([FromBody] PlaAccessPermissionHistoryDto Dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if (Dto == null)
            {
                return BadRequest("Invalid access permission history data.");
            }

            //await _applicationFlowService.CreateAccessPermissionHistory(Dto);
            //return CreatedAtAction(nameof(GetAccessPermissionHistory), new { applicationIdNo = Dto.ApplicationIdNo }, Dto);
            try
            {
                var user = await _applicationFlowService.SaveAccessPermissionHistory(Dto);
                return Ok(new
                {
                    success = true,
                    applicationId = user,
                    //message = "Access Permission History Saved Successfully"
                    message = "Application Forwarded Successfully"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    success = false,
                    message = ex.Message
                });
            }
        }

        // [HttpGet("GetAccessPermissionHistory/{applicationIdNo}")]
        // public async Task<IActionResult> GetAccessPermissionHistory(string applicationIdNo)
        // {
        //     if (string.IsNullOrWhiteSpace(applicationIdNo))
        //     {
        //         return BadRequest("ApplicationIdNo is required.");
        //     }

        //     var history = await _applicationFlowService.GetAccessPermissionHistory(applicationIdNo);

        //     if (history == null || !history.Any())
        //     {
        //         return NotFound("No access permission history found for the given ApplicationIdNo.");
        //     }

        //     return Ok(history);
        // }

        [HttpGet("GetAccessPermissionHistory")]
        public async Task<IActionResult> GetAccessPermissionHistory(
            [FromQuery] string userId,
            [FromQuery] DateTime fromDate,
            [FromQuery] DateTime toDate)
        {
            if (string.IsNullOrWhiteSpace(userId))
            {
                return BadRequest("UserId is required.");
            }

            if (fromDate > toDate)
            {
                return BadRequest("FromDate cannot be greater than ToDate.");
            }

            var history = await _applicationFlowService
                .GetAccessPermissionHistory(userId, DateOnly.FromDateTime(fromDate), DateOnly.FromDateTime(toDate));

            // if (history == null || !history.Any())
            // {
            //     return NotFound("No access permission history found.");
            // }

            return Ok(history);
        }



        [HttpGet("GetApplicationFlowUser")]
        public async Task<IActionResult> GetApplicationFlowUser([FromQuery] string applicationIdNo)
        {
            if (string.IsNullOrWhiteSpace(applicationIdNo))
            {
                return BadRequest("Application ID is required.");
            }

            var result = await _applicationFlowService.GetApplicationFlowUser(applicationIdNo);

            if (result == null)
            {
                return NotFound("Application flow details not found.");
            }

            return Ok(result);
        }

        [HttpGet("GetApplicationFlowNextUser")]
        public async Task<IActionResult> GetApplicationFlowNextUser([FromQuery] string flowUpto, string senderUserTypeCode)
        {
            if (string.IsNullOrWhiteSpace(flowUpto) || string.IsNullOrWhiteSpace(senderUserTypeCode))
            {
                return BadRequest("Application ID is required.");
            }

            var result = await _applicationFlowService.GetApplicationFlowNextUser( flowUpto,  senderUserTypeCode);

            if (result == null)
            {
                return NotFound("Application flow details not found.");
            }

            return Ok(result);
        }

        [HttpPost("RejectApplication")]
        public async Task<IActionResult> RejectApplication(string applicationIdNo,  string RejStatusCode,string Remarks)
        {
            if (string.IsNullOrWhiteSpace(applicationIdNo))
                return BadRequest("Application ID is required.");

            if (string.IsNullOrWhiteSpace(RejStatusCode))
                return BadRequest("StatusCode is required.");

            if (string.IsNullOrWhiteSpace(Remarks))
                return BadRequest("StatusCode is required.");

            try
            {
                var result = await _applicationFlowService.RejectApplication(applicationIdNo, RejStatusCode,Remarks);

                return Ok(new
                {
                    success = true,
                    applicationId = result,
                    message = "Application Rejected Successfully"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    success = false,
                    message = ex.Message
                });
            }
        }

        [HttpPost("SendBackApplication")]
        public async Task<IActionResult> SendBackApplication(
    [FromBody] SendBackApplicationDto dto)
        {
            if (dto == null)
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Invalid request."
                });
            }

            if (string.IsNullOrWhiteSpace(dto.ApplicationIdNo))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Application ID is required."
                });
            }

            if (string.IsNullOrWhiteSpace(dto.UserId))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "User ID is required."
                });
            }

            if (string.IsNullOrWhiteSpace(dto.Remarks))
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Remarks are required."
                });
            }

            try
            {
                var result = await _applicationFlowService
                    .SendBackApplication(dto);

                if (result != "Application sent back successfully.")
                {
                    return BadRequest(new
                    {
                        success = false,
                        message = result
                    });
                }

                return Ok(new
                {
                    success = true,
                    message = result
                });
            }
            catch (Exception ex)
            {
                // Log complete exception in Visual Studio
                Console.WriteLine("========== SEND BACK ERROR ==========");
                Console.WriteLine(ex.ToString());
                Console.WriteLine("=====================================");

                return StatusCode(500, new
                {
                    success = false,
                    message = ex.Message,
                    details = ex.InnerException?.Message
                });
            }
        }

    }
}