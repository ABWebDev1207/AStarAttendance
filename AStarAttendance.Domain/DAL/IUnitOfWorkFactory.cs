using AStarAttendance.DAL.Repositories;

namespace AStarAttendance.Domain.DAL
{
    public interface IUnitOfWorkFactory
    {
        IUnitOfWork Create();
    }
}