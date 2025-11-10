This test is based on part of our real solution, and involves completing the back end for a feature where the front-end has already been implemented.

We require you to fulfil these user stories, following development best practices and implementing applicable design patterns to ensure a robust and maintainable implementation.

1. As a User, I need to edit the Comment of certain Student Events
	- A complete history of events must be retained
	- The name of the person who edited the event must be the name on the displayed version of the event
	- The edit history must be visible on the UI

2. As a User, I need to delete certain Student Events
	- Events may only be soft-deleted
	- The name of the person who deleted the event must be stored
	- Deleted events must be visible on the UI

You will require Visual Studio 2022. The free Community edition will suffice.

To run the solution, set AStarAttendance.Web as the start-up project and launch the debugger.

There is no authorisation on the solution, and no user session, so for convenience we have given a const username in StudentEventService.

The Domain Entity and API Model are in the correct shape, but the database record is not. The database record is simulating a SQL Server database table, so treat it as a row in a SQL table when adding fields.

The event list in the UI is provided by our component library; to make this solution easier to run, we have included a bundled version of the library. This means you will not be able to view the source code of the component.