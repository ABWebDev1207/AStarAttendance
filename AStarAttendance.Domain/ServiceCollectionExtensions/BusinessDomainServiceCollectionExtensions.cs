using AStarAttendance.Domain.DAL;
using AStarAttendance.Domain.Services.Students;
using Microsoft.Extensions.DependencyInjection;

namespace AStarAttendance.Domain.ServiceCollectionExtensions
{
    public static class BusinessDomainServiceCollectionExtensions
    {
        public static IServiceCollection AddDomainCore(this IServiceCollection services)
        {
            services.AddScoped<IStudentEventService, StudentEventService>();

            services.AddSingleton<IUnitOfWorkFactory, UnitOfWorkFactory>();

            services.AddScoped<IStudentChronologyRepository, StubStudentChronologyRepository>();

            return services;
        }
    }
}
