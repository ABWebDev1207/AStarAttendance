using AStarAttendance.DAL.DomainInterface.Transactions;
using AStarAttendance.DAL.Repositories;

namespace AStarAttendance.Domain.DAL
{
    public class UnitOfWorkFactory() : IUnitOfWorkFactory
    {
        public IUnitOfWork Create()
        {
            return new TestUnitOfWork();
        }
    }
}
