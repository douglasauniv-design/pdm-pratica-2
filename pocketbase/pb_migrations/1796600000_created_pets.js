/// <reference path="../pb_data/types.d.ts" />

// Cria a coleção "pets" na primeira vez que o PocketBase sobe com esta pasta
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId("users");

    const collection = new Collection({
      type: "base",
      name: "pets",

      // Regras de acesso: cada tutor só enxerga e altera os próprios pets
      listRule: "owner = @request.auth.id",
      viewRule: "owner = @request.auth.id",
      createRule: '@request.auth.id != "" && @request.body.owner = @request.auth.id',
      updateRule: "owner = @request.auth.id && @request.body.owner:isset = false",
      deleteRule: "owner = @request.auth.id",

      fields: [
        { type: "text", name: "name", required: true, min: 2, max: 40 },
        { type: "text", name: "species", required: true, max: 30 },
        { type: "number", name: "age", min: 0, max: 30, onlyInt: true },
        { type: "bool", name: "vaccinated" },
        {
          type: "relation",
          name: "owner",
          required: true,
          collectionId: users.id,
          maxSelect: 1,
          cascadeDelete: true,
        },
        { type: "autodate", name: "created", onCreate: true, onUpdate: false },
        { type: "autodate", name: "updated", onCreate: true, onUpdate: true },
      ],
    });

    app.save(collection);
  },
  (app) => {
    const collection = app.findCollectionByNameOrId("pets");
    app.delete(collection);
  },
);
