namespace AStarAttendance.Web
{
    public static class PortalServiceCollectionExtensions
    {
        public static IServiceCollection AddWebPortalUI(this IServiceCollection services)
        {
            services.AddCors();

            services
                .AddControllersWithViews()
                .AddRazorRuntimeCompilation();

            services.AddRazorPages();
            services.AddMvc();

            services.AddSession();

            return services;
        }
    }
}
