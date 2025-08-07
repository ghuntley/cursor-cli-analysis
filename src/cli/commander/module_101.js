var X7e = he(sqn => {
  var {
    Argument: P7e
  } = Aue();
  var {
    Command: dQe
  } = K7e();
  var {
    CommanderError: oqn,
    InvalidArgumentError: T7e
  } = iee();
  var {
    Help: cqn
  } = sQe();
  var {
    Option: W7e
  } = AQe();
  sqn.program = new dQe();
  sqn.createCommand = e => new dQe(e);
  sqn.createOption = (e, n) => new W7e(e, n);
  sqn.createArgument = (e, n) => new P7e(e, n);
  sqn.Command = dQe;
  sqn.Option = W7e;
  sqn.Argument = P7e;
  sqn.Help = cqn;
  sqn.CommanderError = oqn;
  sqn.InvalidArgumentError = T7e;
  sqn.InvalidOptionArgumentError = T7e;
});
