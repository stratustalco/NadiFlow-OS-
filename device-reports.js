// The account namespace is selected at session startup, never from a form field.
const deviceReports = {
  key: 'nadi-flow-pilot-1',
  owner: null,
  accountId: null,
  open(accountId) {
    this.accountId = accountId || null;
    this.key = 'nadi-flow-pilot-1' + (accountId ? ':' + accountId : '');
    if (accountId) {
      this.owner = 'account:' + accountId;
    } else {
      const key = 'nadi-flow-guest-owner';
      let id = localStorage.getItem(key);
      if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem(key, id);
      }
      this.owner = 'browser:' + id;
    }
  },
  owns(record) {
    if (!this.owner || record?.source !== 'Pilot community submission') return false;
    if (record.ownerId) return record.ownerId === this.owner;
    // Older signed-in reports were saved only in their author's account partition.
    return Boolean(this.accountId && this.key === 'nadi-flow-pilot-1:' + this.accountId);
  },
  update(command, model) {
    const records = JSON.parse(localStorage.getItem(this.key) || 'null') || model.seed();
    let result;
    if (command.type === 'delete') {
      const index = records.findIndex(record => record.id === command.id);
      if (index < 0 || !this.owns(records[index])) throw Error('Only the owner can delete this report.');
      if (records[index].version !== command.version) throw Error('This report changed. Reopen it before deleting.');
      [result] = records.splice(index, 1);
    } else {
      result = model.apply(records, command, 'Device pilot operator', 'operator', new Date().toISOString());
      if (command.type === 'report') {
        if (!this.owner) throw Error('Browser storage is unavailable. Reopen this workspace to save a report.');
        result.ownerId = this.owner;
        records.push(result);
      } else {
        const index = records.findIndex(record => record.id === result.id);
        records[index] = result;
      }
    }
    localStorage.setItem(this.key, JSON.stringify(records));
    return {records, result};
  }
};
