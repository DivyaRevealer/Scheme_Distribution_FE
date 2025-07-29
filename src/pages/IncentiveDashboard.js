
import { Link } from "react-router-dom";
import {
    FaUploadressCard,
    FaMailBulk,
    FaShoppingBag,
    FaUserFriends,
} from "react-icons/fa";
import { FileInput, Label, Button, TextInput } from "flowbite-react";
import { RiInboxArchiveFill, RiInboxUnarchiveFill } from "react-icons/ri";
import { FaShop } from "react-icons/fa6";

function IncentiveDashboard() {


    return (
        <>
            {/* <div className="p-4  ">
                <div className="p-4  mt-14">
                    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-4 ">
                        <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                            <Link href="/">
                                <div className="grid grid-cols-3">
                                    <div>
                                        <FaShoppingBag
                                            //  color="orange"
                                            className="mt-2 float-left font-bold text-orange-custom"
                                            fontWeight={40}
                                            size={30}
                                        ></FaShoppingBag>
                                    </div>
                                    <div className="col-span-2 ">
                                        <span className="mb-1 text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                                            Items
                                        </span>
                                        <p className="text-2xl"></p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                            <div className="grid grid-cols-3">
                                <div>
                                    <RiInboxArchiveFill
                                        //  color="orange"
                                        className="mt-2 float-left font-bold text-orange-custom"
                                        fontWeight={40}
                                        size={30}
                                    ></RiInboxArchiveFill>
                                </div>
                                <div className="col-span-2 ">
                                    <span className="mb-1 text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                                        Sell-in
                                    </span>
                                    <p className="text-2xl"></p>
                                </div>
                            </div>
                        </div>
                        <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                            <div className="grid grid-cols-3">
                                <div>
                                    <RiInboxUnarchiveFill
                                        //  color="orange"
                                        className="mt-2 float-left font-bold text-orange-custom"
                                        fontWeight={40}
                                        size={30}
                                    ></RiInboxUnarchiveFill>
                                </div>
                                <div className="col-span-2 ">
                                    <span className="mb-1 text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                                        Sell-out
                                    </span>
                                    <p className="text-2xl"></p>
                                </div>
                            </div>
                        </div>
                        <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                            <Link href="/">
                                <div className="grid grid-cols-3">
                                    <div>
                                        <FaShop
                                            //  color="orange"
                                            className="mt-2 float-left font-bold text-orange-custom"
                                            fontWeight={40}
                                            size={30}
                                        ></FaShop>
                                    </div>
                                    <div className="col-span-2 ">
                                        <span className="mb-1 text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                                            Shop
                                        </span>
                                        <p className="text-2xl"></p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>


                </div>
            </div> */}

            {/* <div className="p-4 -mt-5">
                <div className="p-4">
                    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-4">
                        <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                            <h3 className="text-xl font-medium text-gray-900 dark:text-white ">
                                Bulk Deal IMEI
                            </h3>
                            <br />
                            <div>
                                <div className="mb-2 block  ">
                                    <Label htmlFor="password" value="Month " />
                                </div>
                                <TextInput
                                    name="schemename"
                                    type="month"
                                    // value={date}
                                    // onChange={handleChange}
                                    required
                                />
                                <br />
                                <div className="mb-2 block  ">
                                    <Label htmlFor="password" value="File  " />
                                </div>
                                <div className="mt-2 block">
                                    <FileInput id="file-upload" />
                                </div>
                                <div className="flex justify-center gap-4 mt-2">
                                    <Button style={{ backgroundColor: '#FF8A27' }} type="button" >
                                        {"Upload "}
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                            <h3 className="text-xl font-medium text-gray-900 dark:text-white ">
                                Finance Reject IMEI
                            </h3>
                            <br />
                            <div>
                                <div className="mb-2 block  ">
                                    <Label htmlFor="password" value="Month " />
                                </div>
                                <TextInput
                                    name="schemename"
                                    type="month"
                                    // value={date}
                                    // onChange={handleChange}
                                    required
                                />
                                <br />
                                <div className="mb-2 block  ">
                                    <Label htmlFor="password" value="File  " />
                                </div>
                                <div className="mt-2 block">
                                    <FileInput id="file-upload" />
                                </div>
                                <div className="flex justify-center gap-4 mt-2">
                                    <Button style={{ backgroundColor: '#FF8A27' }} type="button" >
                                        {"Upload "}
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                            <h3 className="text-xl font-medium text-gray-900 dark:text-white ">
                                Sell Out IMEI With Activation
                            </h3>
                            <br />
                            <div>

                                <div>
                                    <div className="mb-2 block  ">
                                        <Label htmlFor="password" value="Month " />
                                    </div>
                                    <TextInput
                                        name="schemename"
                                        type="month"
                                        // value={date}
                                        // onChange={handleChange}
                                        required
                                    />
                                    <br />
                                    <div className="mb-2 block  ">
                                        <Label htmlFor="password" value="File  " />
                                    </div>
                                    <div className="mt-2 block">
                                        <FileInput id="file-upload" />
                                    </div>
                                    <div className="flex justify-center gap-4 mt-2">
                                        <Button style={{ backgroundColor: '#FF8A27' }} type="button" >
                                            {"Upload "}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-4 -mt-5">
                <div className="p-4">
                    <div className="grid lg:grid-cols-2 md:grid-cols-2 gap-4">
                        <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                            <h3 className="text-xl font-medium text-gray-900 dark:text-white ">
                                Sell In
                            </h3>
                            <br />
                            <div>
                                <div className="mb-2 block  ">
                                    <Label htmlFor="password" value="Month " />
                                </div>
                                <TextInput
                                    name="schemename"
                                    type="month"
                                    // value={date}
                                    // onChange={handleChange}
                                    required
                                />
                                <br />
                                <div className="mb-2 block  ">
                                    <Label htmlFor="password" value="File  " />
                                </div>
                                <div className="mt-2 block">
                                    <FileInput id="file-upload" />
                                </div>
                                <div className="flex justify-center gap-4 mt-2">
                                    <Button style={{ backgroundColor: '#FF8A27' }} type="button" >
                                        {"Upload "}
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
                            <h3 className="text-xl font-medium text-gray-900 dark:text-white ">
                                Sell Out
                            </h3>
                            <br />
                            <div>
                                <div className="mb-2 block  ">
                                    <Label htmlFor="password" value="Month " />
                                </div>
                                <TextInput
                                    name="schemename"
                                    type="month"
                                    // value={date}
                                    // onChange={handleChange}
                                    required
                                />
                                <br />
                                <div className="mb-2 block  ">
                                    <Label htmlFor="password" value="File  " />
                                </div>
                                <div className="mt-2 block">
                                    <FileInput id="file-upload" />
                                </div>
                                <div className="flex justify-center gap-4 mt-2">
                                    <Button style={{ backgroundColor: '#FF8A27' }} type="button" >
                                        {"Upload "}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}


            {/* 
            <div className="-mt-9 p-4 sm:ml-64">
                <div className="p-4 rounded-lg dark:border-gray-700 overflow-x-auto b">
                    <div className="p-4 rounded-lg  shadow bg-white">
                       
                    </div>
                </div>

            </div> */}


        </>
    );
}


export default IncentiveDashboard;