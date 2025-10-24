const users = [
	{firstName: "Alice", lastName: "Johnson", points: 120},
	{firstName: "Bob", lastName: "Smith", points: 99},
	{firstName: "Charlie", lastName: "Brown", points: 180}
];

users.map(u => ({fullName: u.firstName + " " + u.lastName, membershipStatus: (u.points > 100 ? "Premium" : "Standard")}))
