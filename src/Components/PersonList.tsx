type propsName = {
    names: {
        book: string;
        location: string;
    }[];
};

const PersonList = (props: propsName) => {
    return (
        <div>
            {props.names.map((name) => {
                return (
                    <div key={name.book}>
                        <h2>
                            {name.book} {name.location}
                        </h2>
                    </div>
                );
            })}
        </div>
    );
};

export default PersonList;
